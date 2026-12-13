# Set with BST, WebAssembly build

`BinarySearchTree.h`, `Set.h` and `Exceptions.h` are Sarah's original course files with these changes, so they compile and run correctly with a current compiler:

- `UNIT_TEST` is commented out (the course Makefile does the same).
- `BinarySearchTree::size()` now has `return size(root);` (the original had no return).
- `BinarySearchTree::remove(T)` now assigns `root = remove(root, val);` so removing the root works.

`Set::clear()` in the original does not compile when called, so `wrapper.cpp` clears a set by removing each value.

Build (needs `pip install ziglang`):

    python3 -m ziglang c++ -target wasm32-wasi -mexec-model=reactor -Oz -std=c++11 -fno-exceptions -fno-rtti -Wl,--strip-all wrapper.cpp -o setbst.wasm
    base64 -w0 setbst.wasm > ../setbst.b64.txt
