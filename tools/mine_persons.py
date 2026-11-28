# -*- coding: utf-8 -*-
"""人物生死谱数据管线：从毛宗岗评本全文挖掘人物候选并生成 persons-ext.js。

用法：
  python tools/mine_persons.py mine   # 挖掘候选 -> tools/persons-candidates.json
  python tools/mine_persons.py build  # 合并 tools/persons-curated.json -> docs/data/persons-ext.js

说明：
- 语料 docs/texts/毛宗岗评本.txt 为繁体，输出姓名用简体（zhconv 转换），同时保留 nameTrad。
- 现有 sanguo-data.js 的 227 人不复制进新文件，仅生成 linked 统计（refId + 登场/退场回）。
- 坐骑、仙道在黑名单中排除（用户口径：只收有名有姓的人物）。
"""
import json
import re
import sys
import pathlib
from collections import Counter

from zhconv import convert

ROOT = pathlib.Path(__file__).resolve().parents[1]
TEXT_PATH = ROOT / 'docs' / 'texts' / '毛宗岗评本.txt'
SANGUO_DATA = ROOT / 'docs' / 'data' / 'sanguo-data.js'
CAND_PATH = ROOT / 'tools' / 'persons-candidates.json'
CURATED_PATH = ROOT / 'tools' / 'persons-curated.json'
OUT_PATH = ROOT / 'docs' / 'data' / 'persons-ext.js'

# ---- 排除名单（坐骑 / 仙道，用户口径不入谱；张角等黄巾首领是人物，保留）----
EXCLUDE_NAMES = {
    '赤兔', '的卢', '爪黄飞电', '绝影', '乌骓', '左慈', '于吉', '南华', '南华老仙', '紫虚', '紫虚上人',
}

# ---- 227 人的额外别名阻断（非「姓+字」构词，longtail 去重用）----
# 含尊称/官职/小名代称：这些绝非独立人物，防止被当新人物挖进长尾
ALIAS_BLOCK = {
    '刘皇叔', '曹瞒', '伏后',
    '刘豫州', '曹阿瞒', '阿瞒', '孙讨虏', '孙会稽', '董国舅',
}

# ---- 复姓（繁体，最长匹配优先）----
COMPOUND_SURNAMES = [
    '諸葛', '司馬', '夏侯', '皇甫', '公孫', '太史', '令狐', '鍾離', '申屠',
    '東方', '南宮', '西門', '澹臺', '公冶', '宗政', '濮陽', '淳于', '單于',
    '太叔', '公羊', '穀梁', '宇文', '呼延', '萬俟', '軒轅', '聞人', '尉遲',
    '長孫', '慕容', '獨孤', '赫連', '鮮于', '屈突', '解狐',
]
COMPOUND_SURNAMES.sort(key=len, reverse=True)

# ---- 常见单姓（繁体；取百家姓前段 + 演义常见姓）----
SINGLE_SURNAMES = set(
    '趙錢孫李周吳鄭王馮陳褚衛蔣沈韓楊朱秦尤許何呂施張孔曹嚴華金魏陶姜'
    '戚謝鄒喻柏水竇章雲蘇潘葛奚範彭郎魯韋昌馬苗鳳花方俞任袁柳鄧史唐'
    '費廉岑薛雷賀倪湯滕殷羅畢郝鄔安常樂于時傅皮卞齊康伍餘元卜顧孟平'
    '黃和穆蕭尹姚邵湛汪祁毛禹狄米貝明臧計伏成戴談宋茅龐熊紀舒屈項祝'
    '董梁杜阮藍閔席季麻強賈路婁危江童顏郭梅盛林刁鍾徐邱駱高夏蔡田樊'
    '胡凌霍虞萬支柯管盧莫經房裘繆干解應宗丁宣鄧郁單杭洪包諸左石崔吉'
    '鈕龔程嵇邢滑裴陸榮翁荀羊於惠甄家封芮羿儲靳汲邴糜松井段富巫烏焦'
    '巴弓牧隗山谷車侯宓蓬全郗班仰秋仲伊宮寧仇欒暴甘厲戎祖武符劉景詹'
    '束龍葉幸司韶郜黎薊薄印宿白懷蒲邰從鄂索咸籍賴卓藺屠蒙池喬陰鬱胥'
    '能蒼雙聞莘党翟譚貢勞逄姬申扶堵冉宰酈雍璩桑桂濮牛壽通邊扈燕冀鄔'
    '浦尚農溫別莊晏柴瞿閻充慕連茹習宦艾魚容向古易慎戈廖庾終暨居衡步'
    '都耿滿弘匡國文寇廣祿闕東歐殳沃利蔚越夔隆師鞏聶晁勾敖融冷辛闞那'
    '簡饒空曾毋沙乜養鞠須豐巢關蒯相查後荊紅游竺權逯蓋益桓萬俟'
)
# 姓氏里容易与普通字混淆、且演义中极少作姓的字剔除，降低误报
# （「於」是繁体介词，不作姓；于姓在繁体文本中写作「于」）
SINGLE_SURNAMES -= set('人人民天天大大小小上下中心國國家國王王侯公公民軍車馬年月日東西左右前後於')

# ---- 名字用字黑名单（繁体；这些字出现在候选名里的基本是误报）----
BAD_GIVEN = set(
    '人軍兵將士卒眾馬車船城池郡縣州府朝廷主公先生丞相太守刺史州牧使君'
    '殿下公子夫人小姐郎君校尉都督將軍將士將領將帥將佐軍士軍馬軍兵軍營'
    '一面一聲一起一齊一時一日一言一面不過不見不知不可不如不敢不能不是'
    '之時之事之人之間而言而來而去而走而死而亡曰道言云然則因此所以天下'
    '大怒大喜大笑大哭大驚大駭大敗大勝大軍大將大兵大王大事大叫大喊大喝'
    '小軍小兵小將小卒小人小童小兒女婿女兒女子夫人婦人老夫老人老軍老卒'
    '故分地於足欲書某侯徒功計巾民山年旗仰觀席並進曾齊若相辦權自稱引陰'
    '散夜得方時谷關上江後去看說想知能可如好先也矣焉哉乎呢嘛的了是有在'
)

# ---- 人名上下文（前后字属于这些集合的命中更可能是真人物）----
PREV_CTX = set('殺斬擒捉使令拜封救迎呼喚見命召討獲誅擊攻打追敵詐敗被與同和跟即將')
NEXT_CTX = set('曰道引出乃聞笑怒大自來見遣使領將兵馬上入下降歸敗勝死走奔問答')

# ---- 噪声词黑名单（简体；常用词/地名/人名碎片，抽查后人工归纳）----
NOISE = {
    # 常用词
    '文武', '相待', '相助', '相亲', '相约', '相抱', '相令', '相同', '向前', '向南', '莫非',
    '计议', '计就', '计点', '班师', '班奏', '须臾', '须要', '须坞', '何必', '何处', '何策',
    '何高', '何肯', '何难', '何又', '何反', '何对', '何愁', '何至', '何退', '方才', '许多',
    '施礼', '安排', '步行', '全家', '那里', '那条路', '那厮', '黄昏', '印绶', '万余', '万精',
    '万户', '万岁', '万全', '万骑', '关隘', '能用', '能取', '能制', '能退', '从其', '从者',
    '从骑', '齐出', '齐杀', '齐拥', '齐冲', '齐射', '齐赶', '安肯', '安出', '安居', '封为',
    '谢恩', '谢罪', '幸勿', '幸早', '幸中', '陆续', '余里', '余骑', '余合', '余骁', '钱粮',
    '弓弩', '金帛', '金鼓', '金锁', '束草', '茅草', '童谣', '凤凰', '黄龙', '连环', '阴风',
    '阴魂', '空中', '山势', '蒙头', '屈膝', '扶病', '扶柩', '从容', '强弱', '别图', '徐图',
    '解到', '解其缚', '应弦落', '管待', '宣谕', '尚为', '居其', '居何', '古者', '应承',
    '宗党', '宗兄', '宗正', '宦官', '常侍', '黄门', '文官', '武官', '文帝', '明帝', '全家',
    '和你', '全师', '全装', '师还', '那条路', '武商议', '武官僚', '牛流', '牛宰', '史杨',
    '高二', '洪等', '施犬', '张随', '封出', '平吞', '江赶', '龙腹', '路杀', '路奔', '路截',
    '路抄', '路冲', '路迳', '边杀', '边伏', '魏国', '魏文', '魏阵', '吴蜀', '关蜀', '吴寨',
    '吴必', '吴遣', '吴陆逊', '时蜀', '时吴', '时传', '时杀', '时便', '时行', '时却', '时常',
    '时击', '时曹操', '权问', '权乃', '权召', '权皆', '权差', '权已', '步出', '步步', '平出',
    '平复', '平北', '平西', '平南', '平令', '诸处', '诸臣', '诸弟', '闻报', '闻奏', '闻操',
    '闻孔', '闻郭', '闻四', '闻汝', '闻曹操', '闻孙策', '闻邓艾', '明令', '明又', '明入',
    '明问', '明唤', '明叹', '明辞', '明请', '明嘱', '明已', '明复', '明早', '明亲', '明接',
    '明同', '明再', '明告', '明果', '明提', '明谓', '明变色', '云出', '云乃', '云辞', '云应',
    '云正', '云匹', '云谏', '云为', '云雾', '云挺枪', '关云', '刘皇', '刘玄', '诸葛孔',
    '伏波', '伏罪', '伏皇', '曹贼', '曹家', '刘氏', '严氏', '宫中', '宫门外', '庄前', '山顶',
    '山脚', '山头', '山凹', '山坡', '山僻', '林内', '谷口', '谷中', '江边', '江左', '龙骧',
    # 地名
    '江东', '江南', '江夏', '江陵', '许昌', '夏口', '寿春', '陈仓', '华容', '乌巢', '乌桓',
    '平原', '关中', '关外', '高平', '白河', '白水', '龙冈', '武安', '钟堤', '吴中', '荆襄',
    '陈留', '水陆', '顾左右', '顾谓诸', '顾诸', '魏阵中', '全装贯', '郭迎接', '夏侯驸',
    '安汉', '方息', '韩信', '孙仲',
}

# ---- 纯过场/非人物串黑名单 ----
PLACE_WORD_RE = re.compile(r'[郡縣州城鄉村關津渡口山嶺河江海]')
HUI = re.compile(r'===\s*第(\d{3})回')
CJK = re.compile(r'[\u4e00-\u9fff]')


def load_chapters():
    text = TEXT_PATH.read_text(encoding='utf-8')
    marks = [(m.start(), int(m.group(1))) for m in HUI.finditer(text)]
    chapters = {}
    for i, (pos, no) in enumerate(marks):
        end = marks[i + 1][0] if i + 1 < len(marks) else len(text)
        chapters[no] = text[pos:end]
    return chapters


def mine_candidates(chapters):
    """姓氏表 + 1~2 字名窗口抽取候选，按回统计出现次数，并记录人名上下文命中。"""
    cand = {}  # trad name -> per-chapter Counter
    ctx_hits = Counter()  # trad name -> 前字∈PREV_CTX 或 后字∈NEXT_CTX 的次数
    for no, seg in chapters.items():
        body = seg
        i = 0
        n = len(body)
        while i < n:
            ch = body[i]
            # 复姓
            matched = None
            for cs in COMPOUND_SURNAMES:
                if body.startswith(cs, i):
                    matched = cs
                    break
            if matched:
                base = matched
            elif ch in SINGLE_SURNAMES:
                base = ch
            else:
                i += 1
                continue
            rest = body[i + len(base): i + len(base) + 2]
            if not rest:
                i += 1
                continue
            prev = body[i - 1] if i > 0 else ''
            # 1 字名 / 2 字名
            cands = []
            if rest[0] not in BAD_GIVEN and CJK.match(rest[0]):
                cands.append(base + rest[0])
                if len(rest) == 2 and rest[1] not in BAD_GIVEN and CJK.match(rest[1]):
                    cands.append(base + rest[0] + rest[1])
            for c in cands:
                cand.setdefault(c, Counter())[no] += 1
                nxt = body[i + len(c)] if i + len(c) < n else ''
                if prev in PREV_CTX or nxt in NEXT_CTX:
                    ctx_hits[c] += 1
            i += len(base)
    return cand, ctx_hits


def post_filter(cand, ctx_hits):
    """阈值 + 上下文评分 + 长短名互斥去噪。"""
    total = {k: sum(v.values()) for k, v in cand.items()}
    chapters_n = {k: len(v) for k, v in cand.items()}
    keep = set()
    for k in total:
        if total[k] < 3 or chapters_n[k] < 2:
            continue
        # 上下文保留阈值：绝对命中≥3，或占比≥0.2；超高频词豁免（≥30）
        ratio = ctx_hits[k] / total[k]
        if ctx_hits[k] >= 3 or ratio >= 0.2 or total[k] >= 30:
            keep.add(k)
    # 长短名互斥：k 与其存活前缀 p 同为候选时，
    # 若 p 的独立出现（total[p]-total[k]）很少，说明 p 只是 k 的片段 -> 弃 p 留 k；否则弃 k 留 p
    drop = set()
    for k in sorted(keep, key=len):
        if len(k) < 3:
            continue
        p = k[:-1]
        while len(p) >= 2 and p in drop:
            p = p[:-1]
        if len(p) >= 2 and p in keep:
            if total[p] - total[k] <= max(2, 0.3 * total[p]):
                drop.add(p)
            else:
                drop.add(k)
    keep -= drop
    # 黑名单 / 噪声词过滤
    out = []
    for k in keep:
        simp = convert(k, 'zh-cn')
        if simp in EXCLUDE_NAMES or k in EXCLUDE_NAMES or simp in NOISE:
            continue
        out.append(k)
    return out, total, chapters_n


def cmd_mine():
    chapters = load_chapters()
    cand, ctx_hits = mine_candidates(chapters)
    keep, total, chapters_n = post_filter(cand, ctx_hits)
    rows = []
    for k in keep:
        per = cand[k]
        chs = sorted(per)
        rows.append({
            'nameTrad': k,
            'name': convert(k, 'zh-cn'),
            'mentionCount': total[k],
            'ctxHits': ctx_hits[k],
            'chapters': len(chs),
            'debutCh': chs[0],
            'exitCh': chs[-1],
        })
    rows.sort(key=lambda r: -r['mentionCount'])
    CAND_PATH.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'候选 {len(rows)} 条 -> {CAND_PATH}')


# ---- build：合并 curated + candidates -> persons-ext.js ----

def parse_sanguo_persons():
    text = SANGUO_DATA.read_text(encoding='utf-8')
    key = 'persons:'
    idx = text.find(key)
    if idx < 0:
        return []
    # 从 key 后的第一个 [ 开始，找匹配的 ]（忽略对象内部嵌套的 []）
    bracket_start = text.index('[', idx)
    depth = 0
    i = bracket_start
    end_pos = None
    while i < len(text):
        c = text[i]
        if c == '[':
            depth += 1
        elif c == ']':
            depth -= 1
            if depth == 0:
                end_pos = i
                break
        i += 1
    seg = text[bracket_start + 1:end_pos]
    out = []
    for m in re.finditer(r'\{id:"(p\d+)", name:"([^"]+)", style:"([^"]*)"', seg):
        out.append({'id': m.group(1), 'name': m.group(2), 'style': m.group(3)})
    return out


def name_stats(chapters, names):
    """给定若干写法（含繁体），统计每回命中数。names: list[str]（任意体）。
    命中按最长写法优先，避免「张苞」在「张苞英」里重复计数的问题不做处理（计数仅用于排序参考）。"""
    pats = sorted({n for n in names if n}, key=len, reverse=True)
    per = Counter()
    for no, seg in chapters.items():
        c = 0
        for p in pats:
            c += seg.count(p)
        if c:
            per[no] = c
    return per


def to_trad(s):
    return convert(s, 'zh-tw')


def cmd_build():
    chapters = load_chapters()
    curated = json.loads(CURATED_PATH.read_text(encoding='utf-8'))
    existing = parse_sanguo_persons()
    # 227 人本名 + 字 + 姓+字合成形态（刘玄德/曹孟德/姜伯约/诸葛孔明等），全部用 zhconv 归一化
    _FAM_TRAD = sorted(list(COMPOUND_SURNAMES) + list(SINGLE_SURNAMES), key=len, reverse=True)
    # 简体内部异体/别名统一：把候选挖掘到的异体映射到 sanguo-data.js 的标准写法
    _SIMPL_VARIANTS = {
        '曹叡': '曹睿',       # 异体：叡/睿
        '孙𬘭': '孙綝',       # 异体：綝/𬘭（zhconv 转 B 区字）
        '刘𪻺': '刘璝',       # 异体：璝/𪻺
        '傅肜': '傅彤',       # 异体：肜/彤（史名傅肜，演义作傅彤）
        '王濬': '王浚',       # 异体：濬/浚
        '朱儁': '朱隽',       # 异体：儁/隽
        '伏皇后': '伏后',     # 别名：伏皇后简称伏后
        '劉璝': '刘璝',       # 繁体直接写过来的
    }
    def _normalize(s):
        n = convert(s, 'zh-cn')
        return _SIMPL_VARIANTS.get(n, n)
    def _surname_of(name_trad):
        for f in _FAM_TRAD:
            if name_trad.startswith(f):
                return f
        return name_trad[0]
    existing_names = set()
    for p in existing:
        existing_names.add(_normalize(p['name']))
        if p['style'] and p['style'] != '?':
            existing_names.add(_normalize(p['style']))
            name_trad = convert(p['name'], 'zh-tw')
            surn_trad = _surname_of(name_trad)
            compound_trad = surn_trad + convert(p['style'], 'zh-tw')
            existing_names.add(_normalize(compound_trad))
    existing_names |= {_normalize(n) for n in existing_names}  # 异体归一覆盖

    persons = []
    seen = set()
    for p in curated['persons']:
        name = _normalize(p['name'])
        if name in EXCLUDE_NAMES:
            continue
        if name in existing_names:
            # 计划口径：命中现有 227 人者不复制进 persons[]（linked 已覆盖），仅登记防 longtail 重复
            seen.add(name)
            for a in p.get('alias', []):
                seen.add(_normalize(a))
            continue
        forms = [p.get('nameTrad'), name, to_trad(name)] + [to_trad(a) for a in p.get('alias', [])]
        per = name_stats(chapters, forms)
        if not per:
            print(f'  [warn] {name} 全文未命中', file=sys.stderr)
        chs = sorted(per)
        persons.append({
            'id': f"x{len(persons)+1:03d}",
            'name': name,
            'nameTrad': p.get('nameTrad') or to_trad(name),
            'style': p.get('style'),
            'alias': p.get('alias') or [],
            'faction': p.get('faction', 'other'),
            'birth': p.get('birth'),
            'death': p.get('death'),
            'deathSrc': p.get('deathSrc'),
            'debutCh': chs[0] if chs else None,
            'exitCh': chs[-1] if chs else None,
            'mentionCount': sum(per.values()),
            'tier': p.get('tier', 'core'),
            'kind': p.get('kind', 'other'),
            'disambig': p.get('disambig'),
        })
        seen.add(name)
        for a in p.get('alias', []):
            seen.add(a)

    # 长尾：候选中未被 curated / 现有 227 覆盖且信号较强者
    longtail = []
    if CAND_PATH.exists():
        cands = json.loads(CAND_PATH.read_text(encoding='utf-8'))
        for c in cands:
            cn = _normalize(c['name'])  # 异体统一
            if cn in seen or cn in existing_names or cn in EXCLUDE_NAMES or cn in ALIAS_BLOCK:
                continue
            if c['mentionCount'] < 5 or c['chapters'] < 3:
                continue
            longtail.append({
                'id': f"x{len(persons)+1+len(longtail):03d}",
                'name': cn,  # 用归一化后的名字
                'nameTrad': c['nameTrad'],
                'style': None,
                'alias': [],
                'faction': 'other',
                'birth': None,
                'death': None,
                'deathSrc': None,
                'debutCh': c['debutCh'],
                'exitCh': c['exitCh'],
                'mentionCount': c['mentionCount'],
                'tier': 'longtail',
                'kind': 'other',
                'disambig': None,
            })
    persons += longtail

    # 现有 227 人的登场/退场统计（linked，不复制条目）
    linked = []
    for p in existing:
        forms = [p['name'], to_trad(p['name'])]
        if p['style'] and p['style'] != '?':
            forms += [p['style'], to_trad(p['style'])]
        per = name_stats(chapters, forms)
        chs = sorted(per)
        linked.append({
            'refId': p['id'],
            'name': p['name'],
            'debutCh': chs[0] if chs else None,
            'exitCh': chs[-1] if chs else None,
            'mentionCount': sum(per.values()),
        })

    payload = {
        'version': '2026-11-28',
        'generatedFrom': 'docs/texts/毛宗岗评本.txt（繁体 120 回）+ tools/persons-curated.json',
        'note': '人物生死谱专用扩展人物集；坐骑/仙道不收；生卒不硬填，缺者以登场-退场回画活跃期。',
        'persons': persons,
        'linked': linked,
    }
    OUT_PATH.write_text(
        '/* 三国演义人物生死谱扩展数据（由 tools/mine_persons.py 生成） */\n'
        'window.SANGUO_PERSONS_EXT = ' + json.dumps(payload, ensure_ascii=False, indent=1) + ';\n',
        encoding='utf-8')
    core = sum(1 for p in persons if p['tier'] == 'core')
    print(f'persons-ext.js 已生成：总计 {len(persons)} 人（core {core} / longtail {len(persons)-core}）'
          f'，linked {len(linked)} 人 -> {OUT_PATH}')


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'mine'
    if cmd == 'mine':
        cmd_mine()
    elif cmd == 'build':
        cmd_build()
    else:
        print('用法: python tools/mine_persons.py [mine|build]')
        sys.exit(1)
