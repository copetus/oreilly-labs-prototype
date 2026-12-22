// Additional authored catalog summaries; these do not provision runnable environments.
export const additionalChallenges = {
  "azure": {
    "labs": [
      [
        "query-azure-subscription-settings",
        "Query Azure Subscription Settings",
        "Use a prepared CLI response to identify the active subscription, inspect its tenant, and select the expected subscription for a sample script."
      ],
      [
        "parse-an-azure-resource-id",
        "Parse an Azure Resource ID",
        "Split a supplied resource ID into subscription, resource group, provider, and resource name, then validate the result with sample cases."
      ],
      [
        "reuse-a-bicep-template-with-parameters",
        "Reuse a Bicep Template with Parameters",
        "Move hard-coded storage settings into Bicep parameters and compare the generated deployment values for two environments."
      ],
      [
        "inspect-an-azure-role-definition",
        "Inspect an Azure Role Definition",
        "Read a sample role definition, distinguish allowed actions from excluded actions, and identify the permissions needed by an example app."
      ],
      [
        "validate-an-arm-deployment-template",
        "Validate an ARM Deployment Template",
        "Correct a missing parameter and an invalid resource reference in a starter ARM template, then validate the updated configuration."
      ]
    ],
    "cloud": [
      [
        "host-a-static-website-in-azure-storage",
        "Host a Static Website in Azure Storage",
        "Enable static website hosting on a practice storage account, upload a sample index page, and verify the public website endpoint."
      ],
      [
        "read-an-application-secret-from-azure-key-vault",
        "Read an Application Secret from Azure Key Vault",
        "Store a sample secret in Key Vault, grant a practice identity access, and retrieve the value without embedding it in application code."
      ],
      [
        "send-and-receive-azure-queue-messages",
        "Send and Receive Azure Queue Messages",
        "Create a storage queue, send a sample work item, inspect the message, and delete it after processing it successfully."
      ],
      [
        "create-an-azure-monitor-metric-alert",
        "Create an Azure Monitor Metric Alert",
        "Configure a metric alert for a practice resource, attach an action group, and inspect the alert rule and evaluation settings."
      ],
      [
        "connect-two-azure-virtual-machines-privately",
        "Connect Two Azure Virtual Machines Privately",
        "Inspect two virtual machines in a practice virtual network, check their network security rules, and verify connectivity using their private addresses."
      ],
      [
        "restrict-access-to-an-azure-blob-container",
        "Restrict Access to an Azure Blob Container",
        "Disable public access to a practice container, confirm anonymous requests fail, and retrieve a sample blob with an authorized identity."
      ],
      [
        "push-a-container-image-to-azure-container-registry",
        "Push a Container Image to Azure Container Registry",
        "Build a sample application image, tag it for a practice registry, push it, and inspect the available repository tags."
      ],
      [
        "apply-an-azure-backup-retention-policy",
        "Apply an Azure Backup Retention Policy",
        "Inspect a practice recovery vault, configure a backup schedule and retention policy, and verify which resources the policy protects."
      ]
    ]
  },
  "python": {
    "labs": [
      [
        "add-structured-logging-to-a-python-script",
        "Add Structured Logging to a Python Script",
        "Replace print-based diagnostics with logging, include useful context in each message, and verify that log levels filter noisy output."
      ],
      [
        "normalize-timestamps-with-python-datetime",
        "Normalize Timestamps with Python datetime",
        "Parse sample timestamps with time zones, convert them to UTC, and sort the records without comparing raw date strings."
      ],
      [
        "handle-invalid-records-with-python-exceptions",
        "Handle Invalid Records with Python Exceptions",
        "Read a mixed set of valid and invalid records, catch expected conversion errors, and produce a summary without stopping the entire import."
      ],
      [
        "process-a-file-with-a-python-generator",
        "Process a File with a Python Generator",
        "Turn a starter file reader into a generator, filter matching records, and consume the results without building a second full list."
      ],
      [
        "build-a-python-command-line-interface-with-argparse",
        "Build a Python Command-Line Interface with argparse",
        "Add input-path and output-format arguments to a sample script, define useful defaults, and check its help and validation messages."
      ],
      [
        "represent-inventory-items-with-python-dataclasses",
        "Represent Inventory Items with Python dataclasses",
        "Create a dataclass for a sample inventory record, add a calculated property, and compare the results for several example items."
      ]
    ],
    "cloud": [
      [
        "connect-a-python-lambda-function-to-an-http-endpoint",
        "Connect a Python Lambda Function to an HTTP Endpoint",
        "Deploy a starter Python Lambda handler behind an HTTP API, send a sample request, and check the response and invocation logs."
      ],
      [
        "write-and-query-dynamodb-records-with-python",
        "Write and Query DynamoDB Records with Python",
        "Create sample inventory items with boto3, query a partition key, and handle a lookup that returns no matching records."
      ],
      [
        "load-a-python-app-secret-from-aws-secrets-manager",
        "Load a Python App Secret from AWS Secrets Manager",
        "Retrieve a sample database credential using a practice role, parse the secret payload, and avoid printing the credential in logs."
      ],
      [
        "download-azure-blobs-with-python",
        "Download Azure Blobs with Python",
        "Connect a starter script to a practice storage account, list a container, and download matching reports to a local directory."
      ],
      [
        "publish-and-consume-google-cloud-pub-sub-messages-with-python",
        "Publish and Consume Google Cloud Pub/Sub Messages with Python",
        "Send sample events to a practice topic, receive them through a subscription, and acknowledge only successfully processed messages."
      ],
      [
        "run-a-python-web-app-on-cloud-run",
        "Run a Python Web App on Cloud Run",
        "Build a container for a starter Python service, deploy it to Cloud Run, and verify its health response and request logs."
      ],
      [
        "query-azure-cosmos-db-documents-with-python",
        "Query Azure Cosmos DB Documents with Python",
        "Connect to a practice container, insert sample documents, and use a parameterized query to return items from a chosen category."
      ]
    ]
  },
  "kubernetes": {
    "labs": [
      [
        "set-cpu-and-memory-requests-for-a-pod",
        "Set CPU and Memory Requests for a Pod",
        "Add resource requests and limits to a supplied manifest, validate the configuration, and inspect how the values appear in Pod details."
      ],
      [
        "mount-a-kubernetes-secret-as-a-file",
        "Mount a Kubernetes Secret as a File",
        "Create a sample Secret, reference it through a volume, and verify the expected file path without exposing the value in application logs."
      ],
      [
        "schedule-a-task-with-a-kubernetes-cronjob",
        "Schedule a Task with a Kubernetes CronJob",
        "Configure a starter CronJob schedule, inspect its job template, and create a one-off Job to check the command before scheduling it."
      ],
      [
        "define-namespace-access-with-kubernetes-rbac",
        "Define Namespace Access with Kubernetes RBAC",
        "Create a Role and RoleBinding for a practice service account, then check which resource operations it can perform in the namespace."
      ],
      [
        "find-kubernetes-resources-with-label-selectors",
        "Find Kubernetes Resources with Label Selectors",
        "Label sample Pods and Deployments, select resources by environment and application, and correct a selector that matches nothing."
      ]
    ],
    "cloud": [
      [
        "route-http-traffic-with-kubernetes-ingress",
        "Route HTTP Traffic with Kubernetes Ingress",
        "Deploy two sample services, configure an Ingress with separate paths, and verify that each request reaches the expected application."
      ],
      [
        "keep-application-data-with-a-persistent-volume-claim",
        "Keep Application Data with a Persistent Volume Claim",
        "Create a claim backed by a practice storage class, mount it in a workload, and verify that a test file survives a Pod replacement."
      ],
      [
        "scale-a-workload-with-a-horizontal-pod-autoscaler",
        "Scale a Workload with a Horizontal Pod Autoscaler",
        "Set resource requests, configure an autoscaler for a practice Deployment, and observe replica changes while sending sample traffic."
      ],
      [
        "limit-pod-communication-with-a-networkpolicy",
        "Limit Pod Communication with a NetworkPolicy",
        "Apply a default-deny policy in a practice namespace, allow traffic from a labeled client, and verify both permitted and blocked requests."
      ],
      [
        "roll-out-an-updated-kubernetes-configmap",
        "Roll Out an Updated Kubernetes ConfigMap",
        "Update a setting used by a sample Deployment, restart its Pods in a controlled rollout, and confirm that the app reads the new value."
      ],
      [
        "safely-drain-a-kubernetes-worker-node",
        "Safely Drain a Kubernetes Worker Node",
        "Inspect workloads on a practice node, drain it while respecting a disruption budget, and verify that the workloads are rescheduled."
      ],
      [
        "run-a-batch-import-with-a-kubernetes-job",
        "Run a Batch Import with a Kubernetes Job",
        "Create a Job that processes a supplied data file, inspect successful completion and logs, and retry a version with an invalid input path."
      ],
      [
        "apply-a-resourcequota-to-a-kubernetes-namespace",
        "Apply a ResourceQuota to a Kubernetes Namespace",
        "Set CPU, memory, and object-count quotas in a practice namespace, create workloads within the limits, and inspect a rejected request."
      ]
    ]
  },
  "scala": {
    "labs": [
      [
        "parse-commands-with-a-scala-sealed-trait",
        "Parse Commands with a Scala Sealed Trait",
        "Define a small command hierarchy, match each supported command, and handle malformed input without falling through an incomplete match."
      ],
      [
        "combine-asynchronous-results-with-scala-futures",
        "Combine Asynchronous Results with Scala Futures",
        "Run two prepared asynchronous operations, combine their results, and recover from a failure using a clear fallback value."
      ],
      [
        "clean-text-records-with-scala-string-operations",
        "Clean Text Records with Scala String Operations",
        "Trim and normalize sample text records, split their fields, and preserve useful error information for malformed rows."
      ],
      [
        "test-scala-collection-transformations",
        "Test Scala Collection Transformations",
        "Write tests for a starter collection pipeline, cover empty input and duplicate records, and correct the failing transformation."
      ],
      [
        "parse-csv-fields-into-scala-tuples",
        "Parse CSV Fields into Scala Tuples",
        "Convert supplied CSV fields into typed tuples, reject rows with invalid numbers, and summarize the successfully parsed records."
      ]
    ],
    "cloud": [
      [
        "read-and-write-parquet-with-scala-spark",
        "Read and Write Parquet with Scala Spark",
        "Load a sample dataset in a practice Spark environment, select the required columns, write Parquet output, and read it back for comparison."
      ],
      [
        "update-a-delta-table-with-a-scala-merge",
        "Update a Delta Table with a Scala Merge",
        "Load an existing practice table and a batch of changed records, merge by business key, and verify inserted and updated rows."
      ],
      [
        "process-arriving-files-with-scala-structured-streaming",
        "Process Arriving Files with Scala Structured Streaming",
        "Create a streaming query over a practice input directory, add sample files, and inspect the output and checkpoint location."
      ],
      [
        "inspect-spark-partition-sizes-with-scala",
        "Inspect Spark Partition Sizes with Scala",
        "Read a practice dataset, inspect how records are distributed across partitions, and compare the result after repartitioning by a chosen key."
      ],
      [
        "read-azure-blob-data-from-a-scala-application",
        "Read Azure Blob Data from a Scala Application",
        "Configure access to a practice blob container, read a sample report into a Scala application, and handle a missing object cleanly."
      ],
      [
        "submit-a-scala-data-cleaning-job-to-amazon-emr",
        "Submit a Scala Data-Cleaning Job to Amazon EMR",
        "Package a starter Spark job, submit it to a practice EMR cluster, and verify that cleaned output is written to the expected S3 path."
      ],
      [
        "publish-events-to-kafka-from-scala",
        "Publish Events to Kafka from Scala",
        "Connect a Scala producer to a practice Kafka topic, send sample order events with keys, and verify the records with a consumer."
      ],
      [
        "join-customer-and-order-data-with-scala-spark",
        "Join Customer and Order Data with Scala Spark",
        "Read two practice tables, join them by customer ID, inspect unmatched records, and write a summary grouped by customer region."
      ]
    ]
  },
  "swift": {
    "labs": [
      [
        "model-application-states-with-swift-enums",
        "Model Application States with Swift Enums",
        "Define an enum with associated values for loading, success, and failure, then format each state with an exhaustive switch statement."
      ],
      [
        "handle-file-errors-with-swift-do-catch",
        "Handle File Errors with Swift do-catch",
        "Read a supplied text file, handle missing-file and decoding errors, and print useful messages for each expected failure case."
      ],
      [
        "share-behavior-with-a-swift-protocol",
        "Share Behavior with a Swift Protocol",
        "Define a protocol for a small reporting service, provide two conforming types, and run the same client code against both implementations."
      ],
      [
        "format-dates-for-display-with-swift",
        "Format Dates for Display with Swift",
        "Parse sample ISO timestamps, format them for a chosen locale and time zone, and check how missing values are presented."
      ],
      [
        "combine-concurrent-work-with-a-swift-task-group",
        "Combine Concurrent Work with a Swift Task Group",
        "Run several prepared asynchronous operations, collect their results, and handle one failed operation without discarding successful results."
      ]
    ],
    "cloud": [
      [
        "deploy-a-swift-http-service-to-cloud-run",
        "Deploy a Swift HTTP Service to Cloud Run",
        "Build a Linux container for a starter Swift service, deploy it to a practice Cloud Run project, and verify its health endpoint."
      ],
      [
        "read-azure-blob-content-with-swift-http-requests",
        "Read Azure Blob Content with Swift HTTP Requests",
        "Request a sample blob through a time-limited read URL, inspect the HTTP status, and handle an expired or missing resource response."
      ],
      [
        "expose-a-swift-lambda-handler-through-an-http-api",
        "Expose a Swift Lambda Handler Through an HTTP API",
        "Connect a deployed Swift handler to a practice API route, send a JSON request, and verify the response body and status code."
      ],
      [
        "configure-a-swift-service-with-a-cloud-secret",
        "Configure a Swift Service with a Cloud Secret",
        "Make a sample secret available to a deployed Swift service through its runtime configuration, then verify behavior without logging the secret."
      ],
      [
        "inspect-swift-lambda-invocations-in-cloudwatch",
        "Inspect Swift Lambda Invocations in CloudWatch",
        "Invoke a practice Swift Lambda function with valid and invalid events, find the corresponding log entries, and compare the reported outcomes."
      ],
      [
        "store-sample-records-in-dynamodb-from-swift",
        "Store Sample Records in DynamoDB from Swift",
        "Use a starter Swift client to write and retrieve a sample record in a practice table, then handle an item that is not present."
      ],
      [
        "run-a-swift-vapor-container-on-azure-app-service",
        "Run a Swift Vapor Container on Azure App Service",
        "Push a starter Vapor application image to a practice registry, configure an App Service container, and verify the deployed route."
      ],
      [
        "update-a-swift-service-on-amazon-ecs",
        "Update a Swift Service on Amazon ECS",
        "Deploy a new image revision to a practice ECS service, observe task replacement, and verify the service response after the rollout."
      ]
    ]
  },
  "dotnet": {
    "labs": [
      [
        "read-layered-configuration-in-a-net-app",
        "Read Layered Configuration in a .NET App",
        "Load default settings and environment-specific overrides in a starter console app, then verify which values are selected at runtime."
      ],
      [
        "register-dependencies-in-an-asp-net-core-service",
        "Register Dependencies in an ASP.NET Core Service",
        "Move a starter service behind an interface, register it with dependency injection, and verify its behavior through a sample API endpoint."
      ],
      [
        "cancel-a-long-running-c-operation",
        "Cancel a Long-Running C# Operation",
        "Pass a CancellationToken through a sample asynchronous workflow, cancel it before completion, and handle the resulting cancellation cleanly."
      ],
      [
        "retry-a-transient-http-failure-in-c",
        "Retry a Transient HTTP Failure in C#",
        "Use a prepared HTTP handler that fails temporarily, add a bounded retry loop, and ensure permanent failures return a clear error."
      ],
      [
        "paginate-results-in-an-asp-net-core-endpoint",
        "Paginate Results in an ASP.NET Core Endpoint",
        "Add page and page-size parameters to a sample endpoint, validate invalid values, and return the expected slice of sorted records."
      ]
    ],
    "cloud": [
      [
        "process-azure-queue-messages-with-a-net-function",
        "Process Azure Queue Messages with a .NET Function",
        "Deploy a queue-triggered function, send sample work items, and inspect successful processing and the handling of an invalid message."
      ],
      [
        "read-azure-key-vault-secrets-from-asp-net-core",
        "Read Azure Key Vault Secrets from ASP.NET Core",
        "Grant a practice app identity access to a vault, load a sample configuration secret, and verify the app starts without a hard-coded credential."
      ],
      [
        "store-documents-in-cosmos-db-with-net",
        "Store Documents in Cosmos DB with .NET",
        "Connect a starter API to a practice Cosmos DB container, create a sample document, and retrieve it using its ID and partition key."
      ],
      [
        "send-and-receive-azure-service-bus-messages-with-net",
        "Send and Receive Azure Service Bus Messages with .NET",
        "Send a sample order to a practice queue, receive and complete it in a worker, and inspect the behavior when processing is interrupted."
      ],
      [
        "deploy-a-net-worker-to-azure-container-apps",
        "Deploy a .NET Worker to Azure Container Apps",
        "Build and deploy a starter worker container, configure its runtime settings, and inspect the application logs after processing a sample task."
      ],
      [
        "trace-an-asp-net-core-request-in-application-insights",
        "Trace an ASP.NET Core Request in Application Insights",
        "Enable telemetry for a practice API, send a request through a dependent service, and locate the matching request and dependency records."
      ],
      [
        "deploy-an-asp-net-core-endpoint-to-aws-lambda",
        "Deploy an ASP.NET Core Endpoint to AWS Lambda",
        "Package a starter ASP.NET Core application for Lambda, connect an HTTP route, and verify its response and invocation logs."
      ],
      [
        "cache-api-responses-with-azure-managed-redis-and-net",
        "Cache API Responses with Azure Managed Redis and .NET",
        "Connect a starter API to a practice Redis cache, store a short-lived response, and compare cache-hit and cache-miss behavior."
      ]
    ]
  }
};
