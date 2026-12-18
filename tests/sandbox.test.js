import test from 'node:test';
import assert from 'node:assert/strict';
import {sandboxes,sandboxFiles,executeSandbox} from '../src/sandbox-data.js';
import {catalogItems} from '../src/catalog-data.js';
test('all six sandbox cards have dedicated destinations, version choices and starter files',()=>{
  for(const [id,config] of Object.entries(sandboxes)){
    const card=catalogItems.find(item=>item.id===`sandbox-${id}`);
    assert.equal(new URL(card.href,'http://localhost').searchParams.get('topic'),id);
    assert.equal(new URL(card.href,'http://localhost').pathname,'/sandbox-detail.html');
    assert.ok(config.versions.length>=2);
    for(const version of config.versions){const files=sandboxFiles(id,version);assert.ok(Object.hasOwn(files,config.file));assert.ok(executeSandbox(config.versionCommand,{id,version,files}).output.includes(version));}
  }
});
test('language sandboxes read edited files and only simulate supported print expressions',()=>{
  for(const id of ['python','scala','swift','dotnet']){
    const config=sandboxes[id],files=sandboxFiles(id,config.versions[0]);
    const command=id==='dotnet'?'dotnet run':`${id} ${config.file}`;
    assert.match(executeSandbox(command,{id,version:config.versions[0],files}).output,/Hello from/);
    files[config.file]=id==='dotnet'?'Console.WriteLine("Edited");':id==='scala'?'println("Edited")':'print("Edited")';
    assert.equal(executeSandbox(command,{id,version:config.versions[0],files}).output,'Edited');
    files[config.file]='process.exit()';
    assert.equal(executeSandbox(command,{id,version:config.versions[0],files}).error,true);
  }
});
test('filesystem commands mutate only the provided sandbox files',()=>{
  const files=sandboxFiles('python','3.13.0'),other=sandboxFiles('python','3.12.0');
  const context={id:'python',version:'3.13.0',files};
  executeSandbox('echo "example" > notes.txt',context);
  assert.equal(executeSandbox('cat notes.txt',context).output,'example\n');
  assert.ok(!Object.hasOwn(other,'notes.txt'));
  assert.equal(executeSandbox('cat missing.txt',context).error,true);
  assert.equal(executeSandbox('curl example.com',context).error,true);
});
test('Kubernetes apply and Azure group creation update simulated resources',()=>{
  const kube={id:'kubernetes',version:'1.34',files:sandboxFiles('kubernetes','1.34'),resources:[]};
  assert.match(executeSandbox('kubectl apply -f deployment.yaml',kube).output,/hello-web/);
  assert.match(executeSandbox('kubectl get pods',kube).output,/hello-web/);
  const azure={id:'azure',version:'2.60.0',files:sandboxFiles('azure','2.60.0'),resources:[]};
  executeSandbox('az group create --name practice --location eastus',azure);
  assert.match(executeSandbox('az group list',azure).output,/practice/);
});

import {getSandboxDetail,sandboxDetails} from '../src/sandbox-detail-data.js';
test('each sandbox detail explains its technology and opens its own environment',()=>{
  assert.deepEqual(Object.keys(sandboxDetails).sort(),Object.keys(sandboxes).sort());
  for(const id of Object.keys(sandboxes)){
    const detail=getSandboxDetail(id);
    assert.equal(detail.name,sandboxes[id].name);
    assert.equal(detail.overview.length,2);
    assert.ok(detail.funFact.length>30);
    assert.equal(new URL(detail.factSource).protocol,'https:');
    assert.ok(detail.environment.length>100);
    const url=new URL(detail.startHref,'http://localhost');
    assert.equal(url.pathname,'/sandbox.html');
    assert.equal(url.searchParams.get('topic'),id);
  }
  assert.equal(getSandboxDetail('unknown').id,'python');
});
