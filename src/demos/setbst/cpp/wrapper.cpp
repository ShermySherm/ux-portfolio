// Thin wrapper so a web page can call the Set class. Set.h and BinarySearchTree.h are used as written.
#include <exception>
#include <string>
#include "BinarySearchTree.h"
#include "Set.h"

#define EXPORT(n) __attribute__((export_name(n)))

static Set<int> sets[2] = { Set<int>(vector<int>()), Set<int>(vector<int>()) };
static std::string out;

static const char *fmt(const vector<int> &v) {
  out.clear();
  for (size_t i = 0; i < v.size(); i++) { if (i) out += ", "; out += std::to_string(v[i]); }
  return out.c_str();
}

extern "C" {
EXPORT("set_add") void set_add(int w, int v) { sets[w].add(v); }
EXPORT("set_remove") void set_remove(int w, int v) { sets[w].remove(v); }
EXPORT("set_contains") int set_contains(int w, int v) { return sets[w].contains(v) ? 1 : 0; }
EXPORT("set_size") int set_size(int w) { return sets[w].size(); }
// Set::clear() in the original file does not compile when called, so the demo removes each value instead.
EXPORT("set_clear") void set_clear(int w) { vector<int> v = sets[w].getValues(); for (size_t i = 0; i < v.size(); i++) sets[w].remove(v[i]); }
EXPORT("set_values") const char *set_values(int w) { return fmt(sets[w].getValues()); }
// 0 union, 1 intersection, 2 difference (A minus B), 3 symmetric difference
EXPORT("set_op") const char *set_op(int code) {
  Set<int> r = code == 0 ? sets[0].unionWith(sets[1])
             : code == 1 ? sets[0].intersection(sets[1])
             : code == 2 ? sets[0].difference(sets[1])
                         : sets[0].symmetricDifference(sets[1]);
  return fmt(r.getValues());
}
// 0 disjoint, 1 A subset of B, 2 A superset of B
EXPORT("set_test") int set_test(int code) {
  return code == 0 ? sets[0].isDisjoint(sets[1]) : code == 1 ? sets[0].isSubset(sets[1]) : sets[0].isSuperset(sets[1]);
}
}
