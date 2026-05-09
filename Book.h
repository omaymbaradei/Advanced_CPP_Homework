#ifndef BOOK_H
#define BOOK_H

#include <iostream>
#include <string>

// كلاس أساسي مجرد (Abstract Base Class) مثل كلاس Shape في المحاضرة [cite: 191, 299]
class Book {
protected:
    std::string title;
    int id;
public:
    Book(std::string t, int i) : title(t), id(i) {}
    
    // دالة افتراضية محضة (Pure Virtual Function) [cite: 195]
    virtual void displayInfo() const = 0; 
    
    virtual ~Book() = default; // محطم افتراضي [cite: 197]
    
    int getId() const { return id; }
};

// كلاس مشتق للكتاب الورقي [cite: 299]
class PhysicalBook : public Book {
public:
    PhysicalBook(std::string t, int i) : Book(t, i) {}
    void displayInfo() const override {
        std::cout << "[Paper Book] ID: " << id << " | Title: " << title << std::endl;
    }
};

#endif