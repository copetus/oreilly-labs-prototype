import {programmingSandboxes} from './programming-sandboxes.js?v=0.4.189';
export const sandboxes={
  azure:{name:'Azure',versions:['2.60.0','2.59.0'],versionCommand:'az --version',file:'resources.json',files:{'resources.json':'[]\n'}},
  python:{name:'Python',versions:['3.13.0','3.12.0'],versionCommand:'python --version',file:'main.py',files:{'main.py':'print("Hello from Python")\n'}},
  kubernetes:{name:'Kubernetes',versions:['1.34','1.33'],versionCommand:'kubectl version --client',file:'deployment.yaml',files:{'deployment.yaml':'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: hello-web\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: hello-web\n  template:\n    metadata:\n      labels:\n        app: hello-web\n    spec:\n      containers:\n        - name: web\n          image: nginx:alpine\n'}},
  scala:{name:'Scala',versions:['3.3.9','2.13.18'],versionCommand:'scala --version',file:'Main.scala',files:{'Main.scala':'object Main extends App {\n  println("Hello from Scala")\n}\n'}},
  swift:{name:'Swift',versions:['6.0','5.10'],versionCommand:'swift --version',file:'main.swift',files:{'main.swift':'print("Hello from Swift")\n'}},
  dotnet:{name:'.NET',versions:['9.0','8.0'],versionCommand:'dotnet --version',file:'Program.cs',files:{'Program.cs':'Console.WriteLine("Hello from .NET");\n','Sandbox.csproj':'<Project Sdk="Microsoft.NET.Sdk">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net9.0</TargetFramework>\n  </PropertyGroup>\n</Project>\n'}}
};
Object.assign(sandboxes,programmingSandboxes);

export function sandboxFiles(id,version) {
  const config=sandboxes[id];
  const files={...config.files,'README.md':`# ${config.name} sandbox\n\n${config.versionCommand}\n${config.runCommand||''}\n`};
  if(id==='dotnet')files['Sandbox.csproj']=files['Sandbox.csproj'].replace('net9.0',`net${version}`);
  return files;
}
export function executeSandbox(command,{id,version,files,resources=[]}) {
  const config=sandboxes[id],input=command.trim();
  if(input==='clear')return {clear:true};
  if(input==='pwd')return {output:`/workspace/${id}`};
  if(input==='ls'||input==='ls -la')return {output:Object.keys(files).join('\n')};
  if(input==='help')return {output:`ls\ncat <file>\npwd\ntouch <file>\necho <text>\nclear\n${config.versionCommand}${config.runCommand?`\n${config.runCommand}`:''}`};
  const cat=input.match(/^cat\s+(.+)$/);if(cat)return {output:Object.hasOwn(files,cat[1])?files[cat[1]]:`cat: ${cat[1]}: No such file`,error:!Object.hasOwn(files,cat[1])};
  const touch=input.match(/^touch\s+([\w.-]+)$/);if(touch){if(!Object.hasOwn(files,touch[1]))files[touch[1]]='';return {output:'',filesChanged:true};}
  const echo=input.match(/^echo\s+(.+?)(?:\s+>\s+([\w.-]+))?$/);if(echo){const text=echo[1].replace(/^(['"])(.*)\1$/,'$2');if(echo[2]){files[echo[2]]=text+'\n';return {output:'',filesChanged:true};}return {output:text};}
  if(input===config.versionCommand||(id==='python'&&input==='python3 --version'))return {output:id==='azure'?`azure-cli ${version}`:id==='kubernetes'?`Client Version: v${version}.0`:`${config.name} ${version}`};
  if(config.runCommand&&input===config.runCommand){
    const source=files[config.file];
    if(typeof source!=='string')return {output:`File not found: ${config.file}`,error:true};
    const printPattern=/(?:console\.log|displayln|println!?|print|Println|WriteLine|puts|echo)\s*(?:\(\s*)?(['"])(.*?)\1/g;
    const outputs=[...source.matchAll(printPattern),...source.matchAll(/std::cout\s*<<\s*(['"])(.*?)\1/g)].map(match=>match[2]);
    return outputs.length?{output:outputs.join('\n')}:{output:'No supported print statements found.',error:true};
  }
  if(id==='azure'){
    if(input==='az group list')return {output:JSON.stringify(resources,null,2)};
    const create=input.match(/^az group create .*--name\s+([\w-]+).*--location\s+([\w-]+)/);
    if(create){const group={name:create[1],location:create[2],provisioningState:'Succeeded'};const found=resources.findIndex(item=>item.name===group.name);if(found>=0)resources[found]=group;else resources.push(group);return {output:JSON.stringify(group,null,2)};}
  }
  if(id==='kubernetes'){
    const apply=input.match(/^kubectl apply -f ([\w.-]+)$/);
    if(apply){const source=files[apply[1]];if(source===undefined)return {output:`error: the path "${apply[1]}" does not exist`,error:true};const name=source.match(/\bname:\s*([\w-]+)/)?.[1],kind=source.match(/\bkind:\s*(\w+)/)?.[1];if(!name||kind!=='Deployment')return {output:'error: expected a Deployment manifest with metadata.name',error:true};if(!resources.includes(name))resources.push(name);return {output:`deployment.apps/${name} configured`};}
    if(/^kubectl get (pods|deployments)$/.test(input)){
      if(!resources.length)return {output:'No resources found in default namespace.'};
      return {output:input.endsWith('deployments')?`NAME\tREADY\tUP-TO-DATE\tAVAILABLE\n${resources.map(name=>`${name}\t1/1\t1\t1`).join('\n')}`:`NAME\tREADY\tSTATUS\n${resources.map(name=>`${name}-demo\t1/1\tRunning`).join('\n')}`};
    }
  }
  const run=input.match(id==='python'?/^python3?\s+([\w.-]+)$/:id==='scala'?/^scala\s+([\w.-]+)$/:id==='swift'?/^swift\s+([\w.-]+)$/:/^dotnet run$/);
  if(run&&['python','scala','swift','dotnet'].includes(id)){
    const filename=id==='dotnet'?'Program.cs':run[1];
    if(!Object.hasOwn(files,filename))return {output:`File not found: ${filename}`,error:true};
    const outputs=[...files[filename].matchAll(/(?:print|println|Console\.WriteLine)\(\s*(['"])(.*?)\1\s*\)/g)].map(match=>match[2]);
    return outputs.length?{output:outputs.join('\n')}:{output:'No supported print statements found.',error:true};
  }
  return {output:`Command not available in this sandbox: ${input}`,error:true};
}
