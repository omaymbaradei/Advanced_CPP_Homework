#!/bin/bash

# دالة ترحيب (Welcome Function)
welcome() {
  echo "Welcome, $1"
}

# التأكد من وجود اسم (Check Arguments)
if [ $# -lt 1 ]; then
  echo "Usage: $0 <name>"
  exit 1
fi

# تنفيذ الترحيب
welcome "$1"
