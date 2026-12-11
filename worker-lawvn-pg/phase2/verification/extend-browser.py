from pathlib import Path
p=Path('phase2/verification/browser-e2e.mjs')
s=p.read_text(encoding='utf-8')
s=s.replace(" await logout();await login('lawyer',pass);"," await go('/workspace/allocations');await checkText('Manager allocation UI explicitly not enforced','Chưa được thực thi','#workspacePage')\n await logout();await login('lawyer',pass);",1)
s=s.replace(" await logout();await login('audit',pass);"," await go('/workspace/investigations');await waitVisible('#workspacePage [name=hypothesis]');await fill('#workspacePage [name=title]','Browser investigation');await fill('#workspacePage [name=scope]','Manual test scope');await submit('#workspacePage form');await checkText('SOC manual investigation actual save','Browser investigation','#workspacePage')\n await logout();await login('audit',pass);",1)
s=s.replace(" await logout();await login('staff',pass);"," await go('/workspace/access');await checkText('Data department access UI','Read-only','#workspacePage')\n await go('/workspace/memory');await waitVisible('#workspacePage form');await fill('#workspacePage [name=title]','Browser memory');await fill('#workspacePage [name=content]','Private manual memory');await submit('#workspacePage form');await checkText('Personal memory actual save','Browser memory','#workspacePage')\n await logout();await login('staff',pass);",1)
p.write_text(s,encoding='utf-8')
