#!/usr/bin/env python3
"""تحديث data/orders.json بدون لمس بيانات العملاء.
الاستخدام:
  python3 tools/orders.py set HJ-ABCD-2345 progress "نتابع مع الجهة"
  python3 tools/orders.py list
الحالات: received reviewing progress awaiting done cancelled
"""
import json, re, sys, datetime, pathlib
F = pathlib.Path(__file__).resolve().parent.parent / "data" / "orders.json"
OK = {"received", "reviewing", "progress", "awaiting", "done", "cancelled"}
db = json.loads(F.read_text(encoding="utf-8"))
a = sys.argv[1:]
if a[:1] == ["list"]:
    for k, v in db["orders"].items(): print(k, v["status"], v.get("updated", ""))
elif a[:1] == ["set"] and len(a) >= 3:
    code, st = a[1].upper(), a[2]
    note = a[3] if len(a) > 3 else ""
    if not re.fullmatch(r"HJ-[A-Z0-9]{4}-[A-Z0-9]{4}", code): sys.exit("رقم الطلب غير صحيح")
    if st not in OK: sys.exit("حالة غير معروفة: " + st)
    today = datetime.date.today().isoformat()
    db["orders"][code] = {"status": st, "updated": today, **({"note": note} if note else {})}
    db["updated"] = today
    F.write_text(json.dumps(db, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"); print("تم:", code, st)
else:
    print(__doc__)
