#!/bin/bash
curl --silent --output answer.txt --json @question.json \
  --write-out 'first %{time_starttransfer} s, all %{time_total} s\n' \
  https://assistant.example.com/api/questions
