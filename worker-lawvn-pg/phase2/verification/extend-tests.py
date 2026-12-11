from pathlib import Path
p=Path('phase2/verification/api-e2e.mjs')
s=p.read_text(encoding='utf-8')
anchor=" await expect('guest cannot send without confirm'"
i=s.index(anchor)
s=s[:i]+""" await expect('customer cannot read internal evidence','customer','GET',cp+'/evidence',null,404)
 await expect('edit guest draft',winner,'PATCH',cp+'/guest/'+guest.id+'/draft',{expectedContent:'Test in-app reply',content:'Updated test reply'},200)
 await expect('reject stale edit',winner,'PATCH',cp+'/guest/'+guest.id+'/draft',{expectedContent:'Test in-app reply',content:'Stale'},409)
 await expect('restore guest text for approval',winner,'PATCH',cp+'/guest/'+guest.id+'/draft',{expectedContent:'Updated test reply',content:'Test in-app reply'},200)
"""+s[i:]
anchor=" await expect('no fake SOC alerts'"
i=s.index(anchor)
s=s[:i]+""" const inv=await expect('SOC manual investigation linked to accepted case','soc','POST','/api/v2/soc/investigations',{caseId:child,title:'Manual SOC case',scope:'Authorized test',hypothesis:'Test',evidence:'Manual observed',verdict:''},201,x=>x.source_type==='human-created'&&x.version===1)
 await expect('SOC cannot link private legal case','soc','POST','/api/v2/soc/investigations',{caseId:cid,title:'Invalid',scope:'Test'},403)
 await expect('lawyer cannot read SOC investigation',winner,'GET','/api/v2/soc/investigations/'+inv.id,null,403)
 await expect('SOC edits investigation','soc','PATCH','/api/v2/soc/investigations/'+inv.id,{expectedVersion:1,verdict:'Manual only'},200,x=>x.version===2)
 const mem=await expect('Manager creates own manual memory','manager','POST','/api/v2/personal-memory',{title:'Test memory',content:probe},201,x=>x.version===1)
 await expect('Data cannot read Manager personal memory','data','GET','/api/v2/personal-memory/'+mem.id,null,404)
 await expect('Lawyer cannot read another personal memory',winner,'GET','/api/v2/personal-memory/'+mem.id,null,404)
 await expect('Manager memory readable by owner','manager','GET','/api/v2/personal-memory/'+mem.id,null,200,x=>x.content===probe)
 const uid=winner==='lawyer1'?lawyer1.id:lawyer2.id
 const allocation={workerLimit:2,budgetMinor:1000,currency:'USD',modelAllowlist:['approved-model-test'],toolAllowlist:[],expectedVersion:0}
 await expect('Data cannot allocate workers','data','PUT','/api/v2/admin/agent-allocations/'+uid,allocation,403)
 await expect('Manager stores worker configuration','manager','PUT','/api/v2/admin/agent-allocations/'+uid,allocation,200,x=>x.workerLimit===2&&x.enforcedAtExecution===false)
 await expect('Manager cannot allocate cross tenant','othermanager','PUT','/api/v2/admin/agent-allocations/'+uid,allocation,404)
 await expect('Employee sees own allocation',winner,'GET','/api/v2/agent-allocation',null,200,x=>x.allocation.workerLimit===2)
 await expect('Other employee has no assigned allocation',loser,'GET','/api/v2/agent-allocation',null,200,x=>x.allocation===null)
 await expect('Data department access metadata','data','GET','/api/v2/department-access',null,200,x=>x.scope==='aggregate read-only'&&!JSON.stringify(x).includes(probe))
 await expect('Customer cannot read department access','customer','GET','/api/v2/department-access',null,403)
 const template={kind:'skills',name:'Shared test template',description:'Configuration only',content:'Manual shared configuration',confirmed:true}
 await expect('Data cannot publish directly','data','POST','/api/v2/resources/library',template,403)
 const lib=await expect('Manager explicitly publishes shared unverified template','manager','POST','/api/v2/resources/library',template,201,x=>x.scope==='library'&&x.approvalStatus==='unverified')
 await expect('Staff library list',winner,'GET','/api/v2/resources?kind=skills&scope=library',null,200,x=>x.items.some(y=>y.id===lib.id))
 await expect('Other tenant cannot read template','othermanager','GET','/api/v2/resources/'+lib.id,null,404)
 await expect('Library cannot be overwritten by employee',winner,'PATCH','/api/v2/resources/'+lib.id,{expectedVersion:1,content:'Invalid'},404)
 await expect('Clone library configuration',winner,'POST','/api/v2/resources',{kind:'skills',name:'Copied test template',description:'',sourceResourceId:lib.id},201,x=>x.scope==='custom'&&x.content===template.content)
 await expect('Data metadata update remains unverified','data','PATCH','/api/v2/documents/'+doc.id,{metadata:{reviewNote:'Test only'},expectedSha256:doc.sha256},200,x=>x.metadata.reviewNote==='Test only'&&x.verificationStatus==='unverified')
 await expect('Data cannot promote legal doc through metadata','data','PATCH','/api/v2/documents/'+doc.id,{metadata:{},expectedSha256:doc.sha256,verificationStatus:'verified'},422)
 await expect('Unauthorized runtime execution blocked',winner,'POST','/api/v2/runs',{profileId:'test',role:'admin'},503)
 await expect('Legacy renderer asset blocked',null,'GET','/components/product-renderers.js',null,404)
 await expect('Manager auth audit actual events','manager','GET','/api/v2/admin/audit',null,200,x=>x.items.length>0&&!JSON.stringify(x).includes(probe))
"""+s[i:]
p.write_text(s,encoding='utf-8')
