template <typename T>
class Stack {
private:
    T* data;
    int top;
    int capacity;
public:
    Stack(int cap = 10) : capacity(cap), top(-1) {
        data = new T[capacity]; // حجز ذاكرة ديناميكية [cite: 125]
    }
    
    ~Stack() { delete[] data; } // التخلص من الذاكرة (Destructor) [cite: 144]

    void push(T val) {
        if (top < capacity - 1) data[++top] = val;
    }

    T pop() {
        if (top >= 0) return data[top--];
        throw std::runtime_error("Stack Empty"); // معالجة الاستثناءات [cite: 303]
    }
};