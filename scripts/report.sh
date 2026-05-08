#!/bin/bash

# 1. إنشاء ملف التقرير بتاريخ اليوم
report_file="notes/report_$(date +%Y-%m-%d).txt"

# 2. إضافة المعلومات المطلوبة للملف
echo "--- تقرير العمل اليومي ---" > $report_file
echo "اسم المستخدم الحالي: $(whoami)" >> $report_file
echo "المسار الحالي: $(pwd)" >> $report_file

# حساب عدد الملفات داخل مجلد data
file_count=$(ls data/ | wc -l)
echo "عدد الملفات داخل مجلد data هو: $file_count" >> $report_file

# 3. طباعة عبارة نجاح
echo "تم إنشاء التقرير بنجاح في المسار: $report_file"