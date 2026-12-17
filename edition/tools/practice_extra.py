"""Practice-only MCQs with typed explanations and separate source metadata."""
import json
import re
from pathlib import Path
from .practice_text import EQUATION, inline_text

# PB10 references a related problem only. BPhO versions change the wording,
# options and sometimes the numerical data. All solutions and figures are new.
PAPERS = {
    "PB10": ("PhysicsBowl 2010", "https://aapt.org/programs/physicsbowl/upload/PhysicsBowl_2010.pdf"),
    "IPC11": ("Physics Challenge 2011", "https://www.bpho.org.uk/Papers/IPC/IPC_2011_QP.pdf"),
    "IPC13": ("Physics Challenge 2013", "https://www.bpho.org.uk/Papers/IPC/IPC_2013_QP.pdf"),
    "IPC14": ("Physics Challenge 2014", "https://www.bpho.org.uk/Papers/IPC/IPC_2014_QP.pdf"),
    "AS16": ("AS Challenge 2016", "https://www.bpho.org.uk/Papers/SPC/BPhO_AS_2016_QP.pdf"),
    "IPC19": ("Physics Challenge 2019", "https://www.bpho.org.uk/Papers/IPC/2019_IPC.pdf"),
}


def add_questions(bank, refs, transcripts, equations):
    rows = json.loads(Path('materials/practice-extra.json').read_text())
    seen = {item['stem'] for item in transcripts.values()}
    for row in rows:
        name, src, options = row['id'], row['src'], row['choices']
        prefix = {'apb': 'APB', 'bowl': 'PB', 'bpho': 'BP', 'graphs': 'GR'}[src]
        assert re.fullmatch(prefix + r'-\d{2}', name) and name not in transcripts, name
        assert row['ref'] in refs and row['level'] in (1, 2), name
        assert row['stem'] not in seen and len(set(options.values())) == 4, name
        seen.add(row['stem'])
        assert list(options) == list('ABCD') and row['key'] in options, name
        item = {k: row[k] for k in ('id', 'src', 'ref', 'level', 'key')}
        item.update(kind='MCQ', choices='ABCD', q=[], a=[])
        if src in ('bowl', 'bpho'):
            title, url = PAPERS[row['paper']]
            assert (row['paper'] == 'PB10') == (src == 'bowl'), name
            assert isinstance(row['number'], int) and row['number'] > 0, name
            item.update(label=f"{title}, Q{row['number']}", sourceUrl=url)
        bank.append(item)
        fields = {'stem': row['stem'], 'choices': options}
        if 'context' in row:
            fields['context'] = row['context']
        for value in [row['stem'], row['solution'], *options.values(),
                      *[row[k] for k in ('context','alt') if k in row]]:
            assert value.strip() and not re.search(r'[\u3400-\u9fff]|[\x00-\x09<>]|\[\[', value), name
            assert '$' not in EQUATION.sub('', value), name
            for tex in EQUATION.findall(value):
                assert tex.strip() == tex and not re.search(r'\\(?:href|url|html|include|input|style|class|id)', tex), name
                equations[tex] = None
        transcripts[name] = fields
    return rows


def compile_extras(rows, compiled, equations, artwork, notes):
    for row in rows:
        name = row['id']
        notes[name] = {'en': inline_text(row['solution'], equations)}
        if row.get('alt'):
            picture = artwork.pop(name + ':context:0')
            compiled[name]['context'].insert(0, dict(picture, alt=row['alt'], slice=1001))
        if row.get('graphChoices'):
            for slot, (letter, alt) in enumerate(row['choices'].items(), 2):
                picture = artwork.pop(f"{name}:{letter}:0")
                compiled[name]['choices'][letter] = [
                    dict(picture, alt=alt, slice=1001 + slot * 100)
                ]
    assert not artwork, list(artwork)
