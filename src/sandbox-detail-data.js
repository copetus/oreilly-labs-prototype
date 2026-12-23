import {sandboxes} from './sandbox-data.js?v=0.4.189';
export const sandboxDetails={
  azure:{funFact:"Azure was originally called Windows Azure. It became Microsoft Azure in April 2014.",factSource:"https://azure.microsoft.com/en-us/blog/upcoming-name-change-for-windows-azure/",overview:[
    'Microsoft Azure is a cloud computing platform for building and running applications. It brings together services for computing, storage, networking, and data.',
    'Teams use Azure to host websites, manage infrastructure, and connect applications to cloud services. The Azure CLI provides commands for working with these resources from a terminal.'
  ],environment:'Explore resource-group commands with the Azure CLI and inspect a JSON resource file. Use the editor and terminal to make small changes and examine the results at your own pace.'},
  python:{funFact:"Python takes its name from the comedy series Monty Python’s Flying Circus.",factSource:"https://docs.python.org/3/faq/general.html#why-is-it-called-python",overview:[
    'Python is a general-purpose programming language with a readable syntax. It supports everything from short scripts to larger applications.',
    'Python is widely used for automation, data analysis, web applications, and machine learning. Its standard library and package ecosystem provide tools for many everyday programming tasks.'
  ],environment:'Start with a small Python script in an editor alongside a terminal. Change the example, run it, and experiment with simple output while keeping your files together in one workspace.'},
  kubernetes:{funFact:"Kubernetes takes its name from the Greek word for helmsman or pilot.",factSource:"https://kubernetes.io/docs/concepts/overview/",overview:[
    'Kubernetes is an open-source system for managing containerized applications. It organizes containers into workloads and helps keep those workloads running in a cluster.',
    'Teams use Kubernetes to deploy applications, manage replicas, and roll out updates. YAML manifests describe resources, while the kubectl command-line tool lets you work with them.'
  ],environment:'Explore a starter Deployment manifest in the editor and use kubectl commands in the terminal. Try changes to the example and inspect the resulting workload and Pod information.'},
  scala:{funFact:"Scala’s name comes from “scalable language.”",factSource:"https://docs.scala-lang.org/tutorials/scala-for-java-programmers.html",overview:[
    'Scala is a programming language that combines object-oriented and functional programming. It runs on the Java Virtual Machine and works with Java libraries.',
    'Scala is used for backend services and data-processing applications. Its type system, collections, and functions offer ways to express data transformations and organize application logic.'
  ],environment:'Open a small Scala program, edit its output, and run it from the terminal. The workspace gives you an editor and files for exploring the starter example without a prescribed sequence of tasks.'},
  swift:{funFact:"Swift became open source on December 3, 2015, when Swift.org also launched.",factSource:"https://www.swift.org/about/",overview:[
    'Swift is a programming language used to build applications, particularly for Apple platforms. It combines concise syntax with features such as type inference and optional values.',
    'Developers use Swift for iOS and macOS applications, command-line tools, and server software. Small programs are a useful starting point for exploring its syntax before building larger applications.'
  ],environment:'Experiment with a starter Swift file using the editor and terminal. Change the example’s printed output, run the file, and use the workspace for your own small edits.'},
  dotnet:{funFact:".NET supports three Microsoft programming languages: C#, F#, and Visual Basic.",factSource:"https://dotnet.microsoft.com/en-us/languages",overview:[
    '.NET is a development platform for building and running applications. It includes a runtime, libraries, and tools, and supports languages such as C#.',
    'Developers use .NET for web services, desktop applications, cloud software, and command-line tools. The dotnet command-line tool provides a common way to work with projects.'
  ],environment:'Explore a small C# console project with its source file and project configuration. Edit the program in the IDE and use the terminal to run the starter example and inspect its output.'}
};
for(const [id,config] of Object.entries(sandboxes)){
  if(sandboxDetails[id])continue;
  sandboxDetails[id]={overview:[
    `${config.name} is a programming technology. This workspace includes starter source files for exploring its syntax and project structure.`,
    `Use the ${config.name} starter project to make small edits, inspect the source, and work through examples at your own pace.`
  ],environment:`Start with ${config.file} in the editor alongside the terminal. Read the project README for the available commands, change the example, and keep your experiments together in the workspace.`};
}
export function getSandboxDetail(requested){
  const id=Object.hasOwn(sandboxDetails,requested)?requested:'python';
  return {id,name:sandboxes[id].name,logoSrc:sandboxes[id].logoSrc,...sandboxDetails[id],startHref:`./sandbox.html?topic=${id}`};
}
