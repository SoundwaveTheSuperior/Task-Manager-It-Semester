# System architecture

```mermaid
flowchart LR
    Browser["Browser: HTML, CSS, JavaScript"] -->|"HTTP / JSON"| Api["Spring Boot REST API"]
    Api --> Service["Task service and validation"]
    Service --> Repository["Spring Data JPA"]
    Repository --> Database["H2 locally / PostgreSQL when deployed"]
```

The browser and API are served from the same Spring Boot application. The API validates requests, the service applies task rules and filters, and the repository reads and writes persistent task records. The local profile stores data in an H2 file; deployment can supply PostgreSQL connection settings through environment variables.
