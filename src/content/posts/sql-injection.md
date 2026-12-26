---
title: "SQL injection: when data becomes code"
date: 2026-12-26
section: security
type: Learning notes
draft: false
---

## The idea

A program builds a SQL query as text. If user input is glued into that text, the database cannot tell which part the programmer wrote and which part the user typed. Input that was meant to be **data** gets executed as **code**.

## A small experiment

This runs entirely in memory with Python's built-in `sqlite3`:

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, password TEXT)")
db.execute("INSERT INTO users VALUES ('admin', 's3cret')")

name, password = "admin", "' OR '1'='1"

unsafe = f"SELECT name FROM users WHERE name = '{name}' AND password = '{password}'"
print(db.execute(unsafe).fetchall())  # [('admin',)]

safe = "SELECT name FROM users WHERE name = ? AND password = ?"
print(db.execute(safe, (name, password)).fetchall())  # []
```

## Why the first query fails

After gluing, the condition ends with:

```sql
name = 'admin' AND password = '' OR '1'='1'
```

`AND` is evaluated before `OR`, so the whole condition is true whenever `'1'='1'` is, which is always. The password no longer matters.

## The fix

Use **parameterized queries**. The query structure and the values are passed separately, so a value is never parsed as SQL.

Parameters only replace values. Table or column names that come from a user must be checked against a fixed list of allowed names.

Real applications should also store password hashes, never plain passwords as in this demo.

## References

- [OWASP: SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [Python sqlite3 documentation](https://docs.python.org/3/library/sqlite3.html)
