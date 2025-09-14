A simple Next.js project that fetches and displays users from the [DummyJSON API](https://dummyjson.com/users).

## 🔧 Tech Stack
- Next.js  
- React  
- TailwindCSS  
- [usehooks-ts](https://usehooks-ts.com) → `useDebounceCallback`  

## 📌 Approach
- Created a custom hook **`useUsers`** to fetch and manage user data.  
- Added **GridView** and **ListView** components for toggling layouts.  
- Built a **SearchBar** component with debounced search using `useDebounceCallback`.  
- Implemented filtering by role (All / Admin / User).  
- Applied conditional rendering for:
  - Role badge (Admin users highlighted).  
  - Age-based tags: _Young Explorer_ / _Experienced Traveler_.  
  - Private Email handling.  