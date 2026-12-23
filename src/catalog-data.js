import {programmingSandboxes} from './programming-sandboxes.js?v=0.4.189';
import {additionalChallenges} from './catalog-additions.js?v=0.4.27';
export const catalogTopics = [
  ['kubernetes','Kubernetes'],['azure','Microsoft Azure'],['python','Python'],['java','Java'],
  ['sql','SQL'],['docker','Docker'],['scikit-learn','Scikit-learn'],['go','Go'],['csharp','C#'],
  ['containers','Containers'],['mongodb','MongoDB'],['machine-learning','Machine Learning'],
  ['linear-algebra','Linear Algebra'],['regular-expressions','Regular Expressions'],['statistics','Statistics'],
  ['git','Git'],['algorithms','Algorithms'],['tensorflow','TensorFlow'],['neural-networks','Neural networks'],
  ['csv','CSV'],['data-processing','Data processing'],['testing','Testing'],['pytest','pytest']
];
for(const [id,config] of Object.entries(programmingSandboxes))if(!catalogTopics.some(([topic])=>topic===id))catalogTopics.push([id,config.name]);
export const featuredTopics = [
  ['azure','Azure'],['python','Python'],['kubernetes','Kubernetes'],['scala','Scala'],['swift','Swift'],['dotnet','.Net']
];
// Authored catalog challenges. Only the existing TensorFlow lab has a runnable destination.
const challenges = {
  azure: {
    cloud: [
      ['blob-sas','Share an Azure Blob with a Time-Limited SAS','Upload a sample report to Blob Storage, create a read-only SAS with an expiry, and verify that the link cannot upload new files.'],
      ['managed-identity','Give an Azure App Access with Managed Identity','Enable a system-assigned identity on an App Service app, assign Storage Blob Data Reader, and verify access without an account key.']
    ],
    labs: [
      ['cli-resources','Explore Azure Resources with the CLI','List resource groups, filter resources by tag, and format the results as a table using a prepared Azure CLI exercise.'],
      ['bicep-storage','Define a Storage Account with Bicep','Set a storage account name and location in a starter Bicep template, validate it, and inspect the planned deployment.'],
      ['nsg-rules','Check Azure Network Security Rules','Inspect a network security group, identify the rule allowing SSH, and restrict its source to a supplied test IP address.'],
      ["tags", "Organize Azure Resources with Tags", "Apply environment and owner tags to a supplied resource group, query the tagged resources, and confirm the expected results."],
      ["blob-lifecycle", "Set a Blob Storage Lifecycle Rule", "Edit a starter lifecycle policy to move older block blobs to cool storage, validate the JSON, and inspect the configured rule."],
    ],
    sandbox: ['Azure CLI Sandbox','Explore resource groups, storage, and access settings in an Azure practice environment.']
  },
  python: {
    cloud: [
      ['azure-function','Deploy a Python HTTP Function','Deploy a starter HTTP function to Azure Functions, call it with a query parameter, and inspect its invocation logs.'],
      ['s3-report','Summarize S3 Objects with Python','Use boto3 to list objects in a practice bucket, total their sizes, and save a JSON report with error handling for a missing bucket.']
    ],
    labs: [
      ['tensorflow','Neural Networks: Declare a Neural Network in TensorFlow','Explore the lab files, run a ready-made neural network, and check its parameter counts.'],
      ['csv-summary','Summarize Sales Data from a CSV','Read a small sales file with csv.DictReader, calculate totals by product, and write a summary CSV.'],
      ['pytest-validation','Test a Python Input Validator','Run a prepared pytest suite, handle an empty input in a validation function, and rerun the tests to confirm the fix.'],
      ["json-config", "Read and Validate a JSON Configuration", "Load a local JSON configuration, check that required keys are present, and print a clear message when a value is missing."],
      ["pathlib", "Find Files with Python pathlib", "Search a sample directory for log files, filter them by extension, and print a sorted list of their names and sizes."],
    ],
    sandbox: ['Python Sandbox','Experiment with Python scripts, virtual environments, and tests using a small sample project.']
  },
  kubernetes: {
    cloud: [
      ['rolling-update','Roll Out and Roll Back a Kubernetes App','Deploy a sample web app to a practice cluster, update its image, check the rollout, and restore the previous revision.'],
      ['service-routing','Expose a Deployment with a Kubernetes Service','Create a ClusterIP Service for a web Deployment, send a request from a test Pod, and fix a mismatched selector.']
    ],
    labs: [
      ['pod-logs','Find the Cause of a Failing Pod','Use kubectl get, describe, and logs to inspect a failing Pod and correct a supplied container command.'],
      ['configmap','Configure an App with a ConfigMap','Create a ConfigMap, reference a value as an environment variable in a Deployment, and verify it inside a replacement Pod.'],
      ['scale-deployment','Scale a Kubernetes Deployment','Increase a starter Deployment from one replica to three, inspect Pod readiness, and scale it back down.'],
      ["namespace", "Organize Resources in a Kubernetes Namespace", "Create a practice namespace, apply a supplied Pod manifest within it, and list only the resources in that namespace."],
      ["readiness", "Add a Readiness Probe", "Add an HTTP readiness probe to a starter Deployment, inspect the readiness state, and correct the supplied probe path."],
    ],
    sandbox: ['Kubernetes Sandbox','Practice kubectl commands, Pod manifests, Deployments, and Services in a practice cluster.']
  },
  scala: {
    cloud: [
      ['databricks-summary','Aggregate Sales with Scala in Azure Databricks','Load a sample CSV in a Scala notebook on classic compute, group sales by region, and write the result as a Delta table.'],
      ['spark-job','Run a Scala Spark Job in Databricks','Package a starter Scala Spark application as a JAR, submit it to a job cluster, and inspect the output and run logs.']
    ],
    labs: [
      ['collections','Transform Order Data with Scala Collections','Filter canceled orders, map the remaining values, and calculate a total with a short Scala collection pipeline.'],
      ['options','Handle Missing Values with Scala Option','Replace an unsafe lookup with Option, provide a default value, and verify both found and missing cases.'],
      ['case-classes','Model Events with Scala Case Classes','Define two event types, use pattern matching to format them, and run the supplied examples to check the output.'],
      ["either", "Validate Input with Scala Either", "Return Either from a starter input parser, handle both valid and invalid values, and print the corresponding success or error message."],
      ["groupby", "Group Records with Scala groupBy", "Group a small collection of orders by customer, calculate each customer’s total, and sort the resulting summary."],
    ],
    sandbox: ['Scala Sandbox','Try Scala collections, case classes, and pattern matching in a starter sbt project.']
  },
  swift: {
    cloud: [
      ['lambda-handler','Deploy a Swift Function to AWS Lambda','Build a starter handler with the Swift AWS Lambda Runtime, deploy its Linux executable, and invoke it with a sample JSON event.'],
      ['s3-sdk','Read an S3 Object with the AWS SDK for Swift','Configure a practice AWS profile, read a text object from S3, and handle the response when the key does not exist.']
    ],
    labs: [
      ['codable','Decode a JSON Response with Swift Codable','Define a Codable model, decode a local JSON fixture, and print selected fields while handling a missing optional value.'],
      ['async-fetch','Fetch JSON with Swift async/await','Call a supplied test endpoint with URLSession, check the HTTP status, and decode the response into a Swift model.'],
      ['package-tests','Test a Swift Package','Run the tests in a starter Swift package, fix a small formatting function, and confirm that its edge cases pass.'],
      ["optional-chain", "Read Nested Values with Swift Optionals", "Use optional chaining to read a nested profile value, provide a fallback, and run examples with complete and missing data."],
      ["collection-summary", "Summarize Purchases with Swift Collections", "Filter refunded purchases, map their remaining amounts, and use reduce to calculate the total in a sample Swift script."],
    ],
    sandbox: ['Swift Sandbox','Explore Swift optionals, Codable, and package tests in a command-line Swift project.']
  },
  dotnet: {
    cloud: [
      ['app-service','Deploy an ASP.NET Core API to Azure App Service','Publish a starter API, deploy it to Azure App Service, and verify its health endpoint using the deployed URL.'],
      ['blob-sdk','Upload a File with the Azure SDK for .NET','Use DefaultAzureCredential and the Blob client to upload a sample file, list the container, and download the file to verify its contents.']
    ],
    labs: [
      ['minimal-api','Build an ASP.NET Core Minimal API','Add GET and POST endpoints to a starter task API, then send sample requests and check the returned status codes.'],
      ['ef-sqlite','Store API Data with EF Core and SQLite','Add an entity to a starter DbContext, apply a migration, and create and query a record in a local SQLite database.'],
      ['unit-tests','Test a C# Service with xUnit','Run the supplied tests, fix a discount calculation, and add a case for a zero-value order.'],
      ["linq", "Summarize Orders with LINQ", "Filter a sample list of orders, group them by customer, and calculate totals with a short LINQ query in a console app."],
      ["json", "Deserialize JSON in C#", "Create a record for a sample JSON response, deserialize it with System.Text.Json, and handle a missing optional field."],
    ],
    sandbox: ['.NET Sandbox','Practice C#, dotnet CLI commands, and unit tests in a prepared .NET solution.']
  }
};
for(const [topic,types] of Object.entries(additionalChallenges)){
  for(const [type,items] of Object.entries(types))challenges[topic][type].push(...items);
}
export const catalogItems = featuredTopics.flatMap(([topic,label],topicIndex)=>{
  const group=challenges[topic];
  return [
    ...['cloud','labs'].flatMap((type,typeIndex)=>group[type].map(([slug,title,description],index)=>({
      id:slug==='tensorflow'?slug:`${topic}-${slug}`,title,description,type,topics:[topic],badge:label,logo:topic,
      added:1000-topicIndex*20-typeIndex*5-index,
      ...(slug==='tensorflow'?{href:'./lab-detail.html',type:'cloud',topics:['python','machine-learning','tensorflow','neural-networks']}:{}),
      ...(['csv-summary','pytest-validation'].includes(slug)?{href:`./lab-detail.html?lab=${topic}-${slug}`,topics:[topic,...(slug==='csv-summary'?['csv','data-processing']:['testing','pytest'])]}:{}),
    }))),
    {id:`sandbox-${topic}`,title:group.sandbox[0],description:group.sandbox[1],href:`./sandbox-detail.html?topic=${topic}`,type:'sandboxes',topics:[topic],badge:label,logo:topic,added:800-topicIndex}
  ];
});
for(const [topic,config] of Object.entries(programmingSandboxes)){
  catalogItems.push({id:`sandbox-${topic}`,title:`${config.name} Sandbox`,description:`Explore ${config.name} with editable starter files and a terminal for trying small programming examples at your own pace.`,href:`./sandbox-detail.html?topic=${topic}`,type:'sandboxes',topics:[topic],badge:config.name,logo:topic,logoSrc:config.logoSrc,added:2000-catalogItems.filter(item=>item.type==='sandboxes').length});
}

export function queryCatalog(items,{type='cloud',topics=[],keyword='',sort='recent',page=1,pageSize=15}={}) {
  const query=keyword.trim().toLocaleLowerCase();
  const filtered=items.filter(item=>item.type===type && (!topics.length || item.topics.some(topic=>topics.includes(topic))) && `${item.title} ${item.description} ${item.author||''} ${item.badge}`.toLocaleLowerCase().includes(query));
  filtered.sort((a,b)=>sort==='title-asc'?a.title.localeCompare(b.title):sort==='title-desc'?b.title.localeCompare(a.title):b.added-a.added);
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));
  const current=Math.max(1,Math.min(pages,page));
  const start=(current-1)*pageSize;
  return {items:filtered.slice(start,start+pageSize),total:filtered.length,pages,page:current,start:filtered.length?start+1:0,end:Math.min(start+pageSize,filtered.length)};
}
