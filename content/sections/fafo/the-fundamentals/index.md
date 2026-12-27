---
title: The fundamentals.
draft: true
date: 2026-12-26
---
Okay, so before this I think I've tried to C++ perhaps maybe once in grade 10. And ever since I've mostly written code in Python. It was okay, but I wasn't starstruck. Now I have to go back to it, but it seems like my feelings are different this time. 

There were far too many things I was taking for granted when writing python. There just seems to be too much fucking abstraction, which is good as well I think, but doesn't seem like the best thing for me right now. Its been a long time that I've gone to the internals and I feel like a little time away from the sanctuary of abstractions would do me a little good. Now, I'm not saying that I'll be leaving python all together, fuck no. But I think going back to C++ will perhaps improve my general abilities.

For instance I just learned about constructors in C++, and it turns out there are more ways than one in which you can define it. So basically you can say 

```
struct Point {
    int x;
    int y;
    
    Point() = default; // one type of constructor
    Point(const Point& other_point): x(other.x), y(other.y) {} // another one
    explicit Point(int a): x(a), y(-1) {} // another fucking constructor
};
```

as compared to

```
class Point;
    def __init__(x, y, ...):
        self.x = x
        self.y = y
        ...

# keep going until you want to kill yourself.
```

I feel like I'm starting to get the hang of it. Seems like there might be things here better than the way I was used to do it. And diving a bit deeper into it revealed that this particular feature of the language is written in over 10K lines in the LLVM project [here.](https://github.com/llvm/llvm-project/blob/main/clang/lib/Sema/SemaOverload.cpp)

By the way, as I read more and more, I noticed that I never gave much thought on how this entire compilation even works. Linking seems like a very interesting topic to dive deep into.