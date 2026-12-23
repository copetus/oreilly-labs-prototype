// Historical version presets and editable starter fixtures for the simulated sandbox UI.
export const programmingSandboxes={
  "javascript": {
    "name": "JavaScript",
    "logoSrc": "src/assets/topic-pills/javascript.svg",
    "versions": [
      "2023",
      "2022"
    ],
    "versionCommand": "node --version",
    "runCommand": "node main.js",
    "file": "main.js",
    "files": {
      "main.js": "console.log(\"Hello from JavaScript\");\n"
    }
  },
  "angular": {
    "name": "Angular",
    "logoSrc": "src/assets/topic-pills/angular.svg",
    "versions": [
      "18.0",
      "17.0"
    ],
    "versionCommand": "ng version",
    "runCommand": "npm start",
    "file": "app.component.ts",
    "files": {
      "app.component.ts": "import { Component } from \"@angular/core\";\n\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: \"<h1>Hello from Angular</h1>\"\n})\nexport class AppComponent {}\n\nconsole.log(\"Hello from Angular\");\n"
    }
  },
  "asp-net-core": {
    "name": "ASP.NET Core",
    "logoSrc": "src/assets/topic-pills/asp-net-core.svg",
    "versions": [
      "9.0",
      "8.0"
    ],
    "versionCommand": "dotnet --version",
    "runCommand": "dotnet run",
    "file": "Program.cs",
    "files": {
      "Program.cs": "Console.WriteLine(\"Hello from ASP.NET Core\");\n",
      "Sandbox.csproj": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net9.0</TargetFramework>\n  </PropertyGroup>\n</Project>\n"
    }
  },
  "csharp": {
    "name": "C#",
    "logoSrc": "src/assets/topic-pills/csharp.svg",
    "versions": [
      "13.0",
      "12.0"
    ],
    "versionCommand": "dotnet --version",
    "runCommand": "dotnet run",
    "file": "Program.cs",
    "files": {
      "Program.cs": "Console.WriteLine(\"Hello from C#\");\n",
      "Sandbox.csproj": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net9.0</TargetFramework>\n  </PropertyGroup>\n</Project>\n"
    }
  },
  "c-plus-plus": {
    "name": "C++",
    "logoSrc": "src/assets/topic-pills/c-plus-plus.svg",
    "versions": [
      "23",
      "20"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "g++ main.cpp -o main && ./main",
    "file": "main.cpp",
    "files": {
      "main.cpp": "#include <iostream>\nint main() {\n  std::cout << \"Hello from C++\" << std::endl;\n  return 0;\n}\n"
    }
  },
  "css": {
    "name": "CSS",
    "logoSrc": "src/assets/topic-pills/css.svg",
    "versions": [
      "3",
      "2.1"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "cat style.css",
    "file": "style.css",
    "files": {
      "style.css": "body {\n  font-family: sans-serif;\n  background: #f6f8f9;\n}\n\nh1 {\n  color: #d90032;\n}\n",
      "index.html": "<!doctype html>\n<link rel=\"stylesheet\" href=\"style.css\">\n<h1>Hello from CSS</h1>\n"
    }
  },
  "django": {
    "name": "Django",
    "logoSrc": "src/assets/topic-pills/django.svg",
    "versions": [
      "5.1",
      "5.0"
    ],
    "versionCommand": "django-admin --version",
    "runCommand": "python views.py",
    "file": "views.py",
    "files": {
      "views.py": "print(\"Hello from Django\")\n"
    }
  },
  "electron": {
    "name": "Electron",
    "logoSrc": "src/assets/topic-pills/electron.svg",
    "versions": [
      "33.0",
      "32.0"
    ],
    "versionCommand": "electron --version",
    "runCommand": "npm start",
    "file": "main.js",
    "files": {
      "main.js": "console.log(\"Hello from Electron\");\n"
    }
  },
  "elixir": {
    "name": "Elixir",
    "logoSrc": "src/assets/topic-pills/elixir.svg",
    "versions": [
      "1.17",
      "1.16"
    ],
    "versionCommand": "elixir --version",
    "runCommand": "elixir main.exs",
    "file": "main.exs",
    "files": {
      "main.exs": "IO.puts(\"Hello from Elixir\")\n"
    }
  },
  "flask": {
    "name": "Flask",
    "logoSrc": "src/assets/topics/flask.svg",
    "versions": [
      "3.1",
      "3.0"
    ],
    "versionCommand": "flask --version",
    "runCommand": "python app.py",
    "file": "app.py",
    "files": {
      "app.py": "print(\"Hello from Flask\")\n"
    }
  },
  "flutter": {
    "name": "Flutter",
    "logoSrc": "src/assets/topic-pills/flutter.svg",
    "versions": [
      "3.24",
      "3.22"
    ],
    "versionCommand": "flutter --version",
    "runCommand": "flutter run",
    "file": "main.dart",
    "files": {
      "main.dart": "void main() {\n  print(\"Hello from Flutter\");\n}\n"
    }
  },
  "graphql": {
    "name": "GraphQL",
    "logoSrc": "src/assets/topic-pills/graphql.svg",
    "versions": [
      "2021",
      "2018"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "cat schema.graphql",
    "file": "schema.graphql",
    "files": {
      "schema.graphql": "type Query {\n  greeting: String!\n}\n"
    }
  },
  "go": {
    "name": "Go",
    "logoSrc": "src/assets/topic-pills/go.svg",
    "versions": [
      "1.23",
      "1.22"
    ],
    "versionCommand": "go version",
    "runCommand": "go run main.go",
    "file": "main.go",
    "files": {
      "main.go": "package main\n\nimport \"fmt\"\n\nfunc main() {\n  fmt.Println(\"Hello from Go\")\n}\n"
    }
  },
  "html": {
    "name": "HTML",
    "logoSrc": "src/assets/topic-pills/html.svg",
    "versions": [
      "5",
      "4.01"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "cat index.html",
    "file": "index.html",
    "files": {
      "index.html": "<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"UTF-8\"><title>Sandbox</title></head>\n  <body><h1>Hello from HTML</h1></body>\n</html>\n"
    }
  },
  "ios-development": {
    "name": "iOS development",
    "logoSrc": "src/assets/topic-pills/ios-development.svg",
    "versions": [
      "18.0",
      "17.0"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "swift main.swift",
    "file": "main.swift",
    "files": {
      "main.swift": "print(\"Hello from iOS development\")\n"
    }
  },
  "java": {
    "name": "Java",
    "logoSrc": "src/assets/topic-pills/java.svg",
    "versions": [
      "21",
      "17"
    ],
    "versionCommand": "java --version",
    "runCommand": "java Main.java",
    "file": "Main.java",
    "files": {
      "Main.java": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello from Java\");\n  }\n}\n"
    }
  },
  "kotlin": {
    "name": "Kotlin",
    "logoSrc": "src/assets/topic-pills/kotlin.svg",
    "versions": [
      "2.0",
      "1.9"
    ],
    "versionCommand": "kotlin -version",
    "runCommand": "kotlin main.kt",
    "file": "main.kt",
    "files": {
      "main.kt": "fun main() {\n  println(\"Hello from Kotlin\")\n}\n"
    }
  },
  "laravel": {
    "name": "Laravel",
    "logoSrc": "src/assets/topic-pills/laravel.svg",
    "versions": [
      "11.0",
      "10.0"
    ],
    "versionCommand": "php artisan --version",
    "runCommand": "php index.php",
    "file": "index.php",
    "files": {
      "index.php": "<?php\necho \"Hello from Laravel\";\n"
    }
  },
  "node-js": {
    "name": "Node.js",
    "logoSrc": "src/assets/topic-pills/node-js.svg",
    "versions": [
      "22.0",
      "20.0"
    ],
    "versionCommand": "node --version",
    "runCommand": "node main.js",
    "file": "main.js",
    "files": {
      "main.js": "console.log(\"Hello from Node.js\");\n"
    }
  },
  "next-js": {
    "name": "Next.js",
    "logoSrc": "src/assets/topic-pills/next-js.svg",
    "versions": [
      "15.0",
      "14.0"
    ],
    "versionCommand": "next --version",
    "runCommand": "npm run dev",
    "file": "page.jsx",
    "files": {
      "page.jsx": "console.log(\"Hello from Next.js\");\n\nexport default function App() {\n  return <h1>Hello from Next.js</h1>;\n}\n"
    }
  },
  "php": {
    "name": "PHP",
    "logoSrc": "src/assets/topic-pills/php.svg",
    "versions": [
      "8.3",
      "8.2"
    ],
    "versionCommand": "php --version",
    "runCommand": "php main.php",
    "file": "main.php",
    "files": {
      "main.php": "<?php\necho \"Hello from PHP\";\n"
    }
  },
  "android-development": {
    "name": "Android development",
    "logoSrc": "src/assets/topic-pills/android-development.svg",
    "versions": [
      "15.0",
      "14.0"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "sandbox run",
    "file": "MainActivity.kt",
    "files": {
      "MainActivity.kt": "fun main() {\n  println(\"Hello from Android development\")\n}\n"
    }
  },
  "astro": {
    "name": "Astro",
    "logoSrc": "src/assets/topic-pills/astro.svg",
    "versions": [
      "5.0",
      "4.0"
    ],
    "versionCommand": "astro --version",
    "runCommand": "npm run dev",
    "file": "index.astro",
    "files": {
      "index.astro": "---\nconsole.log(\"Hello from Astro\");\n---\n\n<h1>Hello from Astro</h1>\n"
    }
  },
  "fastapi": {
    "name": "FastAPI",
    "logoSrc": "src/assets/topic-pills/fastapi.svg",
    "versions": [
      "0.115",
      "0.114"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "python main.py",
    "file": "main.py",
    "files": {
      "main.py": "print(\"Hello from FastAPI\")\n"
    }
  },
  "grpc": {
    "name": "gRPC",
    "logoSrc": "src/assets/topic-pills/grpc.svg",
    "versions": [
      "1.67",
      "1.66"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "cat service.proto",
    "file": "service.proto",
    "files": {
      "service.proto": "syntax = \"proto3\";\npackage hello;\n\nservice Greeter {\n  rpc SayHello (HelloRequest) returns (HelloReply);\n}\nmessage HelloRequest { string name = 1; }\nmessage HelloReply { string message = 1; }\n"
    }
  },
  "lua": {
    "name": "Lua",
    "logoSrc": "src/assets/topic-pills/lua.svg",
    "versions": [
      "5.4",
      "5.3"
    ],
    "versionCommand": "lua -v",
    "runCommand": "lua main.lua",
    "file": "main.lua",
    "files": {
      "main.lua": "print(\"Hello from Lua\")\n"
    }
  },
  "openapi": {
    "name": "OpenAPI",
    "logoSrc": "src/assets/topic-pills/openapi.svg",
    "versions": [
      "3.1",
      "3.0"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "cat openapi.yaml",
    "file": "openapi.yaml",
    "files": {
      "openapi.yaml": "openapi: 3.1.0\ninfo:\n  title: Hello API\n  version: 1.0.0\npaths:\n  /hello:\n    get:\n      responses:\n        \"200\":\n          description: Hello response\n"
    }
  },
  "racket": {
    "name": "Racket",
    "logoSrc": "src/assets/topic-pills/racket.svg",
    "versions": [
      "8.14",
      "8.13"
    ],
    "versionCommand": "racket --version",
    "runCommand": "racket main.rkt",
    "file": "main.rkt",
    "files": {
      "main.rkt": "#lang racket\n(displayln \"Hello from Racket\")\n"
    }
  },
  "rails": {
    "name": "Rails",
    "logoSrc": "src/assets/topic-pills/rails.svg",
    "versions": [
      "8.0",
      "7.2"
    ],
    "versionCommand": "rails --version",
    "runCommand": "ruby app.rb",
    "file": "app.rb",
    "files": {
      "app.rb": "puts \"Hello from Rails\"\n"
    }
  },
  "react": {
    "name": "React",
    "logoSrc": "src/assets/topic-pills/react.svg",
    "versions": [
      "19.0",
      "18.0"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "npm run dev",
    "file": "App.jsx",
    "files": {
      "App.jsx": "console.log(\"Hello from React\");\n\nexport default function App() {\n  return <h1>Hello from React</h1>;\n}\n"
    }
  },
  "react-native": {
    "name": "React Native",
    "logoSrc": "src/assets/topic-pills/react-native.svg",
    "versions": [
      "0.76",
      "0.75"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "npm start",
    "file": "App.jsx",
    "files": {
      "App.jsx": "console.log(\"Hello from React Native\");\n\nexport default function App() {\n  return <h1>Hello from React Native</h1>;\n}\n"
    }
  },
  "ruby": {
    "name": "Ruby",
    "logoSrc": "src/assets/topic-pills/ruby.svg",
    "versions": [
      "3.3",
      "3.2"
    ],
    "versionCommand": "ruby --version",
    "runCommand": "ruby main.rb",
    "file": "main.rb",
    "files": {
      "main.rb": "puts \"Hello from Ruby\"\n"
    }
  },
  "rust": {
    "name": "Rust",
    "logoSrc": "src/assets/topic-pills/rust.svg",
    "versions": [
      "1.82",
      "1.81"
    ],
    "versionCommand": "rustc --version",
    "runCommand": "cargo run",
    "file": "main.rs",
    "files": {
      "main.rs": "fn main() {\n    println!(\"Hello from Rust\");\n}\n",
      "Cargo.toml": "[package]\nname = \"hello-sandbox\"\nversion = \"0.1.0\"\nedition = \"2021\"\n"
    }
  },
  "spring": {
    "name": "Spring",
    "logoSrc": "src/assets/topic-pills/spring.svg",
    "versions": [
      "3.3",
      "3.2"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "mvn spring-boot:run",
    "file": "Application.java",
    "files": {
      "Application.java": "public class Application {\n  public static void main(String[] args) {\n    System.out.println(\"Hello from Spring\");\n  }\n}\n"
    }
  },
  "svelte": {
    "name": "Svelte",
    "logoSrc": "src/assets/topic-pills/svelte.svg",
    "versions": [
      "5.0",
      "4.0"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "npm run dev",
    "file": "App.svelte",
    "files": {
      "App.svelte": "<script>\n  console.log(\"Hello from Svelte\");\n</script>\n\n<h1>Hello from Svelte</h1>\n"
    }
  },
  "typescript": {
    "name": "TypeScript",
    "logoSrc": "src/assets/topic-pills/typescript.svg",
    "versions": [
      "5.7",
      "5.6"
    ],
    "versionCommand": "tsc --version",
    "runCommand": "npx tsx main.ts",
    "file": "main.ts",
    "files": {
      "main.ts": "console.log(\"Hello from TypeScript\");\n"
    }
  },
  "vue-js": {
    "name": "Vue.js",
    "logoSrc": "src/assets/topic-pills/vue-js.svg",
    "versions": [
      "3.5",
      "3.4"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "npm run dev",
    "file": "App.vue",
    "files": {
      "App.vue": "<script setup>\nconsole.log(\"Hello from Vue.js\");\n</script>\n\n<template><h1>Hello from Vue.js</h1></template>\n"
    }
  },
  "webassembly": {
    "name": "WebAssembly",
    "logoSrc": "src/assets/topic-pills/webassembly.svg",
    "versions": [
      "2.0",
      "1.0"
    ],
    "versionCommand": "sandbox --version",
    "runCommand": "cat module.wat",
    "file": "module.wat",
    "files": {
      "module.wat": "(module\n  (func (export \"add\") (param $a i32) (param $b i32) (result i32)\n    local.get $a\n    local.get $b\n    i32.add))\n"
    }
  }
};
