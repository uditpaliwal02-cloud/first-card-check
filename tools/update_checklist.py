"""Rewrite "First card number check.xlsx" from src/cards.js. Answers already filled in are kept
if the number hasn't changed. Run from the project folder: python3 tools/update_checklist.py
Needs Node and: pip install openpyxl"""
import json, subprocess
from copy import copy
import openpyxl
from openpyxl.styles import Alignment
from openpyxl.worksheet.cell_range import MultiCellRange

FILE, FIRST = 'First card number check.xlsx', ['super', 'wish', 'go', 'earn', 'slice', 'kotak', 'wow']
LABEL = {'ok': 'Stated on bank page', 'app': 'On the app’s help page', 'general': 'Bank’s general card terms',
         'settled': 'Bank’s pages disagree', 'cited': 'From another site', 'missing': 'Not found'}
js = "const {CARDS,TRY}=require('./src/cards.js');console.log(JSON.stringify([...CARDS,TRY]))"
cards = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)
cards.sort(key=lambda c: FIRST.index(c['id']) if c['id'] in FIRST else 99)
rows = [(c['name'], f) for c in cards for f in c['facts']]

wb = openpyxl.load_workbook(FILE); ws = wb['Check']
style = [copy(ws.cell(6, c)._style) for c in range(1, 9)]
old = {tuple(ws.cell(r, c).value for c in (1, 2, 3)): (ws.cell(r, 7).value, ws.cell(r, 8).value) for r in range(6, ws.max_row + 1)}
for r in range(6, ws.max_row + 1):
    for c in range(1, 9): ws.cell(r, c).value = None; ws.cell(r, c).hyperlink = None
kept = 0
for r, (name, f) in enumerate(rows, 6):
    ans = old.get((name, f['label'], f['text']), (None, None)); kept += ans[0] is not None
    for c, v in enumerate([name, f['label'], f['text'], LABEL[f['st']], 'Open page', f.get('note'), *ans], 1):
        x = ws.cell(r, c); x._style = copy(style[c - 1]); x.value = v
        if c in (3, 6): x.alignment = Alignment(wrap_text=True, vertical='top')
    ws.cell(r, 5).hyperlink = f['src']; ws.cell(r, 5)._style = copy(style[4])
    ws.row_dimensions[r].height = 2 + 15.5 * max(-(-len(f.get('note') or '') // 42), -(-len(f['text']) // 30), 1)
end = 5 + len(rows)
for row in ws.iter_rows(min_row=3, max_row=5):
    for c in row:
        if isinstance(c.value, str) and c.value.startswith('=COUNTA'): c.value = f'=COUNTA(G6:G{end})&" of {len(rows)}"'
for d in ws.data_validations.dataValidation: d.sqref = MultiCellRange(f'G6:G{end}')
first = sum(1 for c in cards if c['id'] in FIRST[:5] for _ in c['facts'])
ws['A2'] = f'Fill the two yellow columns. Start with the first {first} rows: they cover the five cards students will see most.'
wb.save(FILE); print(f'First {first} rows matter most.'); print(f'{len(rows)} rows written, {kept} answers kept')
