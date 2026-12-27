# Version 1.0: is it done?

| Halden needs                       | How we know it                      |
| ---------------------------------- | ----------------------------------- |
| 1. an answer in 10 minutes         | client.py shows the time            |
| 2. a source for every sentence     | tests/test_report.py                |
| 3. only papers of your own teams   | tests/test_permissions.py, the exam |
| 4. nothing leaves the building     | database and model on their server  |
| 5. a person approves the plan      | the agent stops, and waits          |

## What we know, and haven't solved

- The agent reads only the best passage. One exam question of five fails.
- More than 18 searches in one second are too many.
- Scans, tables and other languages.
