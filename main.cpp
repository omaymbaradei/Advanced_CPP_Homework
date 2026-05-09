#include <iostream>
#include <vector>
#include <map>
#include <memory>
#include <algorithm> // لاستخدام الخوارزميات STL
#include "Book.h"
#include "Stack.h"

int main() {
    try {
        // إنشاء الخريطة لتخزين الكتب كما هو مطلوب 
        std::map<int, std::shared_ptr<Book>> library;

        // إضافة مجموعة كتب لتجربة الخوارزميات
        library[102] = std::make_shared<PhysicalBook>("Data Structures", 102);
        library[101] = std::make_shared<PhysicalBook>("C++ Advanced", 101);
        library[103] = std::make_shared<PhysicalBook>("Algorithms", 103);

        std::cout << "--- All Books in Library ---" << std::endl;
        for (const auto& [id, book] : library) {
            book->displayInfo();
        }

        // 1. استخدام STL Algorithms للبحث عن كتاب معين 
        int searchId = 102;
        auto it = library.find(searchId);
        if (it != library.end()) {
            std::cout << "\nFound Book with ID " << searchId << ": " << std::endl;
            it->second->displayInfo();
        } else {
            // معالجة الأخطاء في حال لم يوجد الكتاب 
            throw std::runtime_error("Book ID not found!");
        }

    } catch (const std::exception& e) {
        // التقاط ومعالجة الاستثناءات 
        std::cerr << "Error: " << e.what() << std::endl;
    }

    return 0;
}