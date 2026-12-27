# Q11. AST-Driven Test Selection Frameworks & Contextual Path Dependency Mapping

## 1. Intelligent Test Selection Framework

Parse pre-commit and post-commit source code into Abstract Syntax Trees to identify structural changes in functions, classes, expressions and interfaces. Construct a dependency graph linking modified symbols to callers, imports, API contracts, database schemas, message queues and downstream services. Combine static call-graph analysis with historical test coverage and distributed execution traces. Traverse transitive dependencies to map modified components to affected integration tests.

## 2. Minimal Selection with Coverage Assurance

Select the smallest conservative test subset covering impacted execution paths using dependency reachability and risk-based prioritization. Always include critical security, transaction, tenant-isolation and cross-service contract tests. Detect configuration changes, dynamic dependencies and incomplete coverage mappings. Automatically expand to full regression testing when impact analysis is uncertain. Periodically execute the complete suite, compare selection accuracy and refresh dependency mappings. Block merges when required integration coverage is missing.
