/* Edit the portfolio here. Keep claims and metrics tied to the source records. */
window.PORTFOLIO = {
  github: 'AshutoshLembhe',
  email: 'ashutoshlembhe50@gmail.com',
  projects: [
    {
      id:'secure-messaging', title:'Secure cross-border messaging', category:'java', kicker:'Master’s thesis · Distributed systems', art:['Spring Boot','Kafka','Fabric'],
      repo:'Cross-Border-Systems-using-Kafka-Broker-Architecture-and-Hyper-ledger-Fabric',
      description:'An event-driven messaging prototype combining Java services, encryption and a blockchain-backed public-key registry.',
      tags:['Java','Spring Boot','Kafka','Hyperledger Fabric','Docker'],
      problem:'Build a prototype for confidential, authenticated communication between independent systems across borders.',
      work:['Implemented two Spring Boot applications with Kafka for message transport and decoupling.','Applied AES-256 encryption and ECDSA signatures; used Hyperledger Fabric chaincode to retrieve and verify public keys.','Used idempotent consumers, partitioning and dead-letter topics, containerised components and tested message integrity.'],
      outcome:'A reproducible secure-messaging prototype, with evaluation of latency, integration overhead and fault-recovery limitations. It is an academic prototype, not a production security guarantee.'
    },
    {
      id:'hospital',title:'Hospital management system',category:'java',kicker:'Microservices · Full stack',art:['React','Eureka','Services'],repo:'Hospital-Management-System',
      description:'Independent doctor, patient, appointment and nurse services with Spring Boot, React and database-per-service architecture.',
      tags:['Java','Spring Boot','React','MySQL','Eureka'],
      problem:'Separate hospital workflows into modular services with clear responsibilities and independent persistence.',
      work:['Developed REST APIs and Spring Boot services for doctors, patients, nurses and appointments.','Used Eureka for service discovery and MySQL databases for each microservice.','Evaluated code quality, performance and security with SonarQube, JMeter and OWASP ZAP.'],
      outcome:'A modular application demonstrating service discovery, REST communication and independent data ownership. Architectural review identified resilience, monitoring and security-header improvements.'
    },
    {
      id:'home-services',title:'Home service marketplace',category:'java',kicker:'Software design · Clean architecture',art:['Book','Service','MySQL'],repo:'Home-Service-Marketplace-System',
      description:'A Java web application for booking household services, built around SOLID principles and reusable design patterns.',
      tags:['Java','Spring Boot','MySQL','Thymeleaf','JUnit'],
      problem:'Create a maintainable application for customers to discover and book household utility services.',
      work:['Built a Spring Boot application and MySQL persistence for users, providers and bookings.','Applied Factory, Strategy, State, Observer and Decorator patterns to structure responsibilities.','Used JUnit, Postman and SonarQube in development and evaluation.'],
      outcome:'A booking application demonstrating object-oriented design, relational data handling and extensible business logic.'
    },
    {
      id:'integration',title:'Parallel numerical integration',category:'java',kicker:'Concurrency · Coursework',symbol:'ForkJoin',
      description:'Java implementations of parallel numerical integration, comparing task decomposition, thread counts and runtime.',
      tags:['Java','ForkJoinPool','ExecutorService','Amdahl’s law'],
      problem:'Understand the overheads and speedup limits of parallel numerical integration on multi-core CPUs.',
      work:['Implemented task and data parallelism using ForkJoinPool, RecursiveTask and ExecutorService.','Benchmarked different input sizes and configurations across up to 16 threads.','Compared measured scaling with Amdahl’s law, Gustafson–Barsis’s law and the Karp–Flatt metric.'],
      outcome:'A comparative concurrency study that examines thread coordination, workload granularity and parallel efficiency.'
    },
    {
      id:'forest',title:'Parallel forest-fire simulation',category:'java',kicker:'Concurrent simulation · Coursework',symbol:'Thread / Grid',
      description:'A concurrent grid-based simulation of forest-fire spread and recovery, with synchronisation for shared state.',
      tags:['Java','ExecutorService','ForkJoinPool','Synchronisation'],
      problem:'Parallelise a simulation while preserving correct concurrent updates to shared grid state.',
      work:['Applied ExecutorService task parallelism and ForkJoinPool data parallelism.','Used RecursiveAction and synchronisation to protect shared state during simulation updates.','Compared grid sizes and worker counts on an eight-core system to analyse runtime and speedup.'],
      outcome:'A Java simulation exploring the trade-offs between task decomposition, synchronisation cost and scalability.'
    },
    {
      id:'hpc',title:'MOGON KI benchmark suite',category:'hpc',kicker:'Research · CPU performance',symbol:'MPI × OMP',repo:'mogon-ki-hpc-benchmarks',
      description:'Reproducible NPB, LULESH and IO500 experiments, with raw Slurm output, scaling analysis and explicit validity checks.',
      tags:['Slurm','MPI','OpenMP','LULESH','Lustre'],
      problem:'Understand how resource counts, communication and storage affect parallel benchmark behaviour.',
      work:['Automated NPB experiments across 1–256 MPI ranks and up to 128 OpenMP threads.','Measured LULESH fixed-mesh OpenMP runtime at about 120 s on one thread and 12 s on 128 threads.','Documented an invalid LULESH MPI executable configuration, short IO500 stonewall times and an incomplete eight-rank run.'],
      outcome:'Recorded scripts, logs and analysis support reproducible CPU scaling comparisons. LULESH MPI runs are diagnostic only; the exploratory IO500 scores are not official benchmark results.'
    },
    {
      id:'gpu-research',title:'GPU capacity for LLM workloads',category:'hpc',kicker:'Research · GPU architecture',symbol:'GPU / LLM',
      description:'Hardware-sizing analysis of transformer training: model states, GPU memory, parallelism, interconnects and checkpoint I/O.',
      tags:['A100','A40','MI250','H100','ZeRO'],
      problem:'Determine how model size, memory requirements and data movement constrain LLM training on HPC hardware.',
      work:['Compared A100 SXM4 80 GB, A40 48 GB and MI250 128 GB GPU groups, plus a documented private H100 80 GB node.','Studied dense transformer and mixture-of-experts architecture, data/tensor/pipeline/expert parallelism and ZeRO partitioning.','Estimated weights, gradients, optimizer states and checkpoint write requirements across models from 1B to 405B parameters.'],
      outcome:'Architecture and capacity estimates for GPU workloads. These analyses are separate from measured end-to-end LLM training runs; no GPU benchmark speedup is claimed.'
    },
    {
      id:'onnx',title:'ONNX coursework project',category:'ai',type:'course',kicker:'Completed · Udemy coursework',symbol:'ONNX',
      description:'Completed an ONNX project through Udemy coursework as part of my continued learning in machine-learning systems.',
      tags:['ONNX','Course project'],
      problem:'Build practical familiarity with ONNX through a guided project.',
      work:['Completed the ONNX project included in Udemy coursework.'],
      outcome:'A completed course-based learning project. An independent public repository has not yet been published.'
    },
    {
      id:'rag',title:'LlamaRAG document assistant',category:'ai',kicker:'Generative AI · Retrieval',art:['PDF','Chroma','Llama 3'],repo:'LlamaRAG-Retrieval-Augmented-Generation-with-ChromaDB-Ollama-main',
      description:'A local question-answering pipeline that retrieves document passages before generating an answer with Llama 3.',
      tags:['Python','LangChain','ChromaDB','Ollama','Hugging Face'],
      problem:'Connect natural-language questions to information stored in PDF documents using a local retrieval workflow.',
      work:['Ingested and chunked PDF documents.','Created Hugging Face gte-small sentence embeddings and stored vectors in ChromaDB.','Connected retrieval to a locally hosted Llama 3 model using Ollama and a LangChain RetrievalQA chain.'],
      outcome:'An end-to-end document retrieval and generation pipeline using local model serving.'
    },
    {
      id:'taxi',title:'NYC taxi fare prediction',category:'ai',kicker:'Big data · Regression',symbol:'SparkSQL',repo:'NYC-Taxi-Fare-Prediction',
      description:'A PySpark pipeline for cleaning urban trip data, engineering features and comparing fare-prediction models.',
      tags:['PySpark','SparkSQL','Random Forest','Regression'],
      problem:'Prepare large-scale taxi-trip data for reliable fare estimation.',work:['Filtered invalid trips and outliers with PySpark and SparkSQL.','Selected predictive features and validated the cleaned dataset.','Compared Linear Regression, Lasso Regression and Random Forest models.'],outcome:'A scalable preprocessing and model-comparison workflow for urban mobility data.'
    },
    {
      id:'loan',title:'Loan default prediction',category:'ai',kicker:'Machine learning · Classification',symbol:'Risk / ML',repo:'Comparing-Loan-Default-Prediction-accuracy-using-different-machine-learning-techniques',
      description:'A comparative machine-learning study of loan default classification, feature selection and model evaluation.',
      tags:['Python','scikit-learn','Random Forest','Cross-validation'],
      problem:'Compare classification techniques for identifying loan default risk.',work:['Prepared input features and compared multiple classification models.','Explored Random Forest, Logistic Regression and Gradient Boosting.','Applied feature selection, hyperparameter tuning and cross-validation.'],outcome:'A model comparison that considers both predictive performance and interpretability, without claiming a production credit-decision system.'
    },
    {
      id:'music',title:'Music popularity classification',category:'ai',kicker:'Machine learning · Audio features',symbol:'Audio / ML',repo:'Popularity-Classification-of-Sound-Tracks',
      description:'Predicting track popularity from audio and metadata features through preprocessing and classifier comparison.',tags:['Python','SVM','XGBoost','Random Forest'],
      problem:'Explore how audio characteristics and metadata relate to track popularity.',work:['Preprocessed audio and metadata features.','Applied feature engineering and classification methods including SVM, XGBoost and Random Forest.','Compared model evaluation results to understand predictive signals.'],outcome:'A data-driven exploration of music popularity classification.'
    }
  ],
  skills:[
    {title:'Java & backend',items:['Java','Spring Boot / Spring Framework','JPA / Hibernate / JDBC','REST API design','Spring Security / OAuth 2.0 / JWT','JUnit / Mockito']},
    {title:'Distributed systems & data',items:['Apache Kafka','Eureka service discovery','Microservices','MySQL / PostgreSQL / SQL','Hyperledger Fabric','AES / ECDSA']},
    {title:'Languages & frontend',items:['C / C++ / C#','Python','JavaScript / React','Thymeleaf','PowerShell / Bash','.NET / WPF']},
    {title:'AI & machine learning',items:['scikit-learn / XGBoost','PySpark / SparkSQL','Feature engineering / model evaluation','LangChain / RAG','Hugging Face embeddings','ChromaDB / Ollama','ONNX (completed course project)']},
    {title:'HPC & performance',items:['Slurm / Linux','MPI / OpenMPI / OpenMP','ForkJoinPool / ExecutorService','NPB / LULESH / IO500','Lustre / scaling analysis','GPU memory & LLM capacity analysis']},
    {title:'Cloud, delivery & automation',items:['Docker / Kubernetes','Git / GitHub','Azure / AWS fundamentals','SonarQube / JMeter / OWASP ZAP','Power Apps / Power Automate / Dataverse','Power BI / SharePoint / FetchXML']}
  ],
  publications:[
    {year:'2023',title:'Enhancement in skin cancer detection using image super resolution and convolutional neural network',venue:'Procedia Computer Science',citation:'u-x6o8ySG0sC'},
    {year:'2024',title:'Hybrid Approach for Quantifying Company Assets Using Structural Credit Risk Models',venue:'Sustainable Development in AI, Blockchain, and E-Governance Applications',citation:'9yKSN-GCB0IC'},
    {year:'2023',title:'Design and analysis of LSPMSM and effect of stator slots on efficiency',venue:'Second International Virtual Conference on Intelligent Robotics',citation:'d1gkVwhDpl0C'}
  ]
};
