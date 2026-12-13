## ข้อ 2 
ช่วยเขียน function ด้วย TypeScript รับค่าเป็น string[] แล้วเรียงข้อมูลตามตัวอักษรและตัวเลข เช่น TH2 ต้องมาก่อน TH19 ถ้ามีตัวอักษรต่อท้ายตัวเลขอย่าง TH3Netflix ก็ต้องเรียงได้ด้วย แล้ว return เป็น string[] โดยไม่แก้ array เดิม และเขียน test ด้วย
ตัวอย่าง
["TH19", "SG20" , "TH2"] => [ "SG20" , "TH2", "TH19",]
["TH10", "TH3Netflix" , "TH1", "TH7"] => [ "TH1", "TH3Netflix" , "TH7", "TH10"]
## ข้อ 3 
ช่วยเขียน function autocomplete ด้วย TypeScript รับค่า search, items และ maxResult ให้ค้นหาคำโดยไม่สนใจตัวพิมพ์เล็กพิมพ์ใหญ่ ให้คำที่ขึ้นต้นด้วย search มาก่อน ตามด้วยคำที่มี search อยู่ตรงกลางและท้ายคำ แล้ว return ตามจำนวน maxResult ที่กำหนด และเขียน test ด้วย
ตัวอย่าง 
autocomplete("th", ["Mother", "Think", "Worthy", "Apple", "Android"], 2)
จากตัวอย่างนี้ ค้นหาคำที่มี "th"จะได้ ้"Mother", "Think", "Worthy" จากนั้นนำคำมาเรียงจะได้ "Think","Mother", "Worthy" แต่เรารับแค่2 ตัวจึงได้ ["Think","Mother"]
## ข้อ 6 
ช่วยสร้างโครงสร้าง function tribonacci ด้วย TypeScript รับค่าเริ่มต้นเป็น number[] ที่มี 0–3 ตัว และจำนวนผลลัพธ์ที่ต้องการเป็น number แล้ว return เป็น number[]  โดยtribonacci จะเป็นการบวกกันของ3ตัวข้างหน้า  และเขียน test ด้วย
ตัวอย่าง
f([1, 3, 5], 5) => [1, 3, 5, 9, 17]
f([2, 2, 2], 3) => [2, 2, 2]
f([10, 10, 10], 4) => [10, 10, 10, 30]
