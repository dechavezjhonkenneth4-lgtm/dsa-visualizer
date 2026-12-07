 // ===== DSA Algorithm Visualizer =====
const AN={
bubble:'Like bubbles rising in water: the biggest number keeps swapping with its neighbor until it floats to the end.',
selection:'Like picking the shortest student to stand first in line, then the next shortest, and so on.',
insertion:'Like sorting playing cards in your hand: pick up one card and slide it into the right spot.',
quick:'Like splitting a class around one "pivot" student: shorter ones go left, taller ones go right, then repeat.',
counting:'Like counting votes: tally how many times each number appears, then write them out in order.',
radix:'Like sorting mail: first by the last digit, then the next digit, until every digit is done.',
merge:'Like cutting a pile of papers into tiny piles, then merging them back together in order.',
linear:'Like looking for a name on a list by reading it from the top, one line at a time.',
binary:'Like the number guessing game: always guess the middle and cut the possibilities in half.'};
const EX={
bubble:{s:[`Start with the unsorted array [6, 3, 8, 5, 2].`,`Compare 6 and 3. 6 is bigger, so swap them: [3, 6, 8, 5, 2].`,`Compare 6 and 8. They are already in the right order, so no swap: [3, 6, 8, 5, 2].`,`Compare 8 and 5. Swap them: [3, 6, 5, 8, 2].`,`Compare 8 and 2. Swap them: [3, 6, 5, 2, 8]. The biggest value, 8, has "bubbled up" to the end.`,`Run through the array again, but ignore the last value. After pass 2: [3, 5, 2, 6, 8].`,`After pass 3: [3, 2, 5, 6, 8].`,`After pass 4: [2, 3, 5, 6, 8]. Sorted!`],
n:[`An array with values to sort.`,`An inner loop that compares neighbors and swaps them if the left value is bigger. It checks one value less each round, because the end of the array is already sorted.`,`An outer loop that repeats the inner loop n − 1 times.`],
u:`Good for learning and for very small lists. It is easy to understand, but too slow for big data.`,
t:`Each pass compares neighbors, and we need about n passes, so we do about n × n comparisons. That is O(n²). With the early-stop check, an already sorted array needs only one pass, so the best case is O(n). Doubling the array size makes the work about 4 times bigger.`,
c:`my_array = [64, 34, 25, 12, 22, 11, 90, 5]
n = len(my_array)

for i in range(n - 1):
    swapped = False                      # did we swap anything this round?
    for j in range(n - i - 1):
        if my_array[j] > my_array[j + 1]:
            my_array[j], my_array[j + 1] = my_array[j + 1], my_array[j]
            swapped = True
    if not swapped:                      # no swaps means it is already sorted
        break

print("Sorted array:", my_array)
# Output: Sorted array: [5, 11, 12, 22, 25, 34, 64, 90]`},
selection:{s:[`Start with the unsorted array [64, 25, 12, 22, 11].`,`Scan the whole array. The smallest value is 11. Swap it with the first value: [11, 25, 12, 22, 64].`,`Scan the rest [25, 12, 22, 64]. The smallest is 12. Swap it with 25: [11, 12, 25, 22, 64].`,`Scan [25, 22, 64]. The smallest is 22. Swap it with 25: [11, 12, 22, 25, 64].`,`Scan [25, 64]. 25 is already the smallest, so nothing moves. The array is sorted: [11, 12, 22, 25, 64].`],
n:[`An array with values to sort.`,`An inner loop that goes through the unsorted part and remembers the index of the lowest value.`,`An outer loop that moves the boundary of the sorted part one step to the right, n − 1 times, and swaps the lowest value into place.`],
u:`Useful when swapping is expensive, because it makes at most n − 1 swaps.`,
t:`For each of the n positions we scan the values that are left, so about n²/2 comparisons: O(n²). Unlike Bubble Sort, this is the same in the best, average, and worst case. The good news: it makes at most n − 1 swaps.`,
c:`my_array = [64, 34, 25, 12, 22, 11, 90, 5]
n = len(my_array)

for i in range(n - 1):
    min_index = i                        # assume the first unsorted value is the smallest
    for j in range(i + 1, n):
        if my_array[j] < my_array[min_index]:
            min_index = j                # found a smaller value
    my_array[i], my_array[min_index] = my_array[min_index], my_array[i]

print("Sorted array:", my_array)
# Output: Sorted array: [5, 11, 12, 22, 25, 34, 64, 90]`},
insertion:{s:[`Start with the unsorted array [7, 3, 9, 4, 1]. The first value, 7, counts as our sorted part.`,`Take 3. It is smaller than 7, so 7 moves right and 3 goes in front: [3, 7, 9, 4, 1].`,`Take 9. It is bigger than 7, so it stays where it is: [3, 7, 9, 4, 1].`,`Take 4. 9 and 7 shift right, and 4 lands after 3: [3, 4, 7, 9, 1].`,`Take 1. Everything shifts right and 1 goes to the front: [1, 3, 4, 7, 9]. Sorted!`],
n:[`An array with values to sort.`,`An outer loop that picks one value at a time (the key), starting from index 1.`,`An inner loop that shifts every bigger value to the right, then puts the key in the gap.`],
u:`Very fast on arrays that are already almost sorted, and good for small lists.`,
t:`Worst case (array in reverse order): every value shifts past all the values before it, about n²/2 moves: O(n²). Best case (already sorted): each value is checked just once: O(n). Average case: O(n²).`,
c:`my_array = [64, 34, 25, 12, 22, 11, 90, 5]

for i in range(1, len(my_array)):
    key = my_array[i]                    # the value we want to insert
    j = i - 1
    while j >= 0 and my_array[j] > key:
        my_array[j + 1] = my_array[j]    # shift the bigger value to the right
        j -= 1
    my_array[j + 1] = key                # drop the key into the gap

print("Sorted array:", my_array)
# Output: Sorted array: [5, 11, 12, 22, 25, 34, 64, 90]`},
quick:{s:[`Start with [7, 2, 9, 4, 6]. Pick the last value, 6, as the pivot.`,`Move every value smaller than 6 to the left side. 2 and 4 move forward: [2, 4, 9, 7, 6].`,`Swap the pivot into the gap between the small and big values: [2, 4, 6, 7, 9]. The value 6 is now in its final position.`,`Do the same on the left part [2, 4] and the right part [7, 9]. Both are already in order.`,`No part has more than one unsorted value left. The array is sorted: [2, 4, 6, 7, 9].`],
n:[`An array with values to sort.`,`A partition function that picks a pivot, moves smaller values to the left, and puts the pivot in its final place.`,`A recursive function that calls itself on the part left of the pivot and the part right of the pivot.`],
u:`Usually the fastest in practice for general data. It can be slow if the pivot is always the smallest or biggest value.`,
t:`Best and average case: each split makes two similar-sized parts, so there are about log n levels and each level does about n work: O(n log n). Worst case: the pivot is always the smallest or biggest value (for example, an already sorted array when we pick the last value), so we get O(n²).`,
c:`def partition(arr, low, high):
    pivot = arr[high]                    # the last value is the pivot
    i = low
    for j in range(low, high):
        if arr[j] < pivot:               # smaller values go to the left
            arr[i], arr[j] = arr[j], arr[i]
            i += 1
    arr[i], arr[high] = arr[high], arr[i]  # pivot goes to its final place
    return i

def quick_sort(arr, low, high):
    if low < high:
        p = partition(arr, low, high)
        quick_sort(arr, low, p - 1)      # sort the left part
        quick_sort(arr, p + 1, high)     # sort the right part

my_array = [64, 34, 25, 12, 22, 11, 90, 5]
quick_sort(my_array, 0, len(my_array) - 1)
print("Sorted array:", my_array)
# Output: Sorted array: [5, 11, 12, 22, 25, 34, 64, 90]`},
counting:{s:[`Start with [4, 2, 2, 8, 3, 3, 1]. The biggest value is 8, so make a count list with 9 slots (0 to 8), all zero.`,`Read each value and add 1 to its slot. After reading everything: [0, 1, 2, 2, 1, 0, 0, 0, 1].`,`Read the count list from left to right. Slot 1 has 1, so write 1. Slot 2 has 2, so write 2, 2. Slot 3 has 2, so write 3, 3. Slot 4 has 1, so write 4. Slot 8 has 1, so write 8.`,`The result is [1, 2, 2, 3, 3, 4, 8]. Sorted, and we never compared two values!`],
n:[`An array of whole numbers (zero or higher).`,`A count list with max + 1 slots, all starting at zero.`,`A loop that counts each value, and a loop that writes the values back in order using the counts.`],
u:`Great when the numbers are whole numbers and the biggest value is not huge, like test scores from 0 to 100.`,
t:`We read n values and then read k slots (k = the biggest value), so the time is O(n + k). It is very fast when k is small, but wasteful when k is huge, like sorting [1, 1000000].`,
c:`my_array = [4, 2, 2, 8, 3, 3, 1]

max_val = max(my_array)
count = [0] * (max_val + 1)              # one slot for every possible value

for num in my_array:
    count[num] += 1                      # tally each number

sorted_array = []
for value in range(len(count)):
    for _ in range(count[value]):        # write the value as many times as it was counted
        sorted_array.append(value)

print("Sorted array:", sorted_array)
# Output: Sorted array: [1, 2, 2, 3, 3, 4, 8]`},
radix:{s:[`Start with [170, 45, 75, 90, 2]. The biggest value has 3 digits, so we need 3 rounds.`,`Round 1: sort by the ones digit (0, 5, 5, 0, 2). Result: [170, 90, 2, 45, 75].`,`Round 2: sort by the tens digit (7, 9, 0, 4, 7). Values with the same digit keep their order. Result: [2, 45, 170, 75, 90].`,`Round 3: sort by the hundreds digit (0, 0, 1, 0, 0). Result: [2, 45, 75, 90, 170]. Sorted!`],
n:[`An array of whole numbers.`,`A loop over the digit places: ones, tens, hundreds, and so on, until the biggest number runs out of digits.`,`10 buckets (0 to 9). Each round, put every value in the bucket of its current digit, then collect the buckets in order.`],
u:`Good for lots of whole numbers that have a limited number of digits, like student ID numbers or phone numbers.`,
t:`If the biggest number has d digits, we do d rounds, and each round goes through all n values: O(d × n). For numbers with few digits this can beat comparison sorts, but it needs extra memory for the buckets.`,
c:`my_array = [170, 45, 75, 90, 2]

exp = 1                                  # 1 = ones place, 10 = tens place, ...
while max(my_array) // exp > 0:
    buckets = [[] for _ in range(10)]    # one bucket for each digit 0-9
    for num in my_array:
        digit = (num // exp) % 10
        buckets[digit].append(num)
    my_array = [num for bucket in buckets for num in bucket]
    exp *= 10

print("Sorted array:", my_array)
# Output: Sorted array: [2, 45, 75, 90, 170]`},
merge:{s:[`Start with [6, 3, 8, 1]. Split it into two halves: [6, 3] and [8, 1].`,`Split again until every piece has one value: [6] [3] [8] [1]. A single value is already sorted.`,`Merge [6] and [3]: 3 is smaller, so it goes first: [3, 6]. Merge [8] and [1]: [1, 8].`,`Merge [3, 6] and [1, 8]. Compare 3 and 1: take 1. Compare 3 and 8: take 3. Compare 6 and 8: take 6. Only 8 is left, so take it.`,`The result is [1, 3, 6, 8]. Sorted!`],
n:[`An array with values to sort.`,`A function that splits the array in half and calls itself on each half until one value is left.`,`A merge step that compares the first values of two sorted halves and always takes the smaller one.`],
u:`Always fast, even in the worst case, and it keeps equal values in their original order. The downside is that it uses extra memory.`,
t:`Halving the array gives about log n levels, and merging at each level touches all n values: O(n log n) in the best, average, and worst case. It needs extra memory of size n for the merged lists.`,
c:`def merge_sort(arr):
    if len(arr) <= 1:
        return arr                       # one value is already sorted
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    result.extend(left[i:])              # add what is left over
    result.extend(right[j:])
    return result

my_array = [64, 34, 25, 12, 22, 11, 90, 5]
print("Sorted array:", merge_sort(my_array))
# Output: Sorted array: [5, 11, 12, 22, 25, 34, 64, 90]`},
linear:{s:[`Start with the array [3, 8, 5, 1, 9]. We are looking for the value 1.`,`Check index 0: the value is 3. Not a match.`,`Check index 1: the value is 8. Not a match.`,`Check index 2: the value is 5. Not a match.`,`Check index 3: the value is 1. It is a match! Return index 3.`],
n:[`An array with values, and a target value to find.`,`A loop that goes through the array one index at a time.`,`An if statement that returns the index when the value equals the target, and a return of −1 if the loop ends without a match.`],
u:`Use it when the array is not sorted or when it is very small.`,
t:`Worst case: the target is last or not in the array, so we check all n values: O(n). Best case: the target is first: O(1). On average we check about half the array, which is still O(n). Doubling the array size doubles the work.`,
c:`def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i                     # found it, return the index
    return -1                            # went through everything, not found

my_array = [3, 8, 5, 1, 9]
result = linear_search(my_array, 1)

if result != -1:
    print("Value found at index", result)
else:
    print("Value not found")
# Output: Value found at index 3`},
binary:{s:[`Start with the SORTED array [2, 5, 8, 12, 16, 23, 38]. We are looking for 23.`,`low = 0, high = 6, so mid = 3. The middle value is 12. 12 is smaller than 23, so the target must be on the right. Set low = 4.`,`low = 4, high = 6, so mid = 5. The middle value is 23. It is a match! Return index 5.`,`We needed only 2 checks, instead of up to 7 checks with Linear Search.`],
n:[`A sorted array and a target value to find.`,`Two variables, low and high, that mark the part of the array we are still searching.`,`A loop that runs while low <= high. It checks the middle value, then moves low up or high down to throw away half of the array.`],
u:`Very fast on big sorted lists. One million values need only about 20 checks.`,
t:`Each check cuts the remaining values in half: n → n/2 → n/4 → ... So we need about log₂ n checks: O(log n). The best case is O(1), when the middle value is the target. Remember: the array must be sorted first.`,
c:`def binary_search(arr, target):          # arr must be sorted
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid                   # found it
        elif arr[mid] < target:
            low = mid + 1                # search the right half
        else:
            high = mid - 1               # search the left half
    return -1

my_array = [2, 5, 8, 12, 16, 23, 38]
result = binary_search(my_array, 23)

if result != -1:
    print("Value found at index", result)
else:
    print("Value not found")
# Output: Value found at index 5`}};
function showEx(){const e=EX[$('alg').value];$('steps').innerHTML=e.s.map(x=>`<li>${x.replace(/\[[^\]]*\]/g,m=>`<code>${m}</code>`)}</li>`).join('');$('need').innerHTML=e.n.map(x=>`<li>${x}</li>`).join('');$('use').textContent=e.u;$('tc').textContent=e.t;$('code').textContent=e.c;$('ct').textContent=cur().n+' in Python';renderPseudo()}
// Which line of the example code (in EX[...].c, starting at 0) lights up for each step of the animation
const LM={
bubble:[-1,-1,6,7],
selection:[-1,-1,-1,6,-1,8],
insertion:[-1,3,-1,-1,6,-1,8],
quick:[-1,-1,-1,-1,4,5,7],
counting:[-1,-1,-1,6,-1,11],
radix:[-1,-1,-1,6,8],
merge:[-1,-1,-1,-1,-1,12,13,16,15,17],
linear:[-1,2,3,4],
binary:[-1,3,4,5,8,10,11,6]};
function renderPseudo(){const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');$('pseudo').innerHTML=EX[$('alg').value].c.split('\n').map((l,i)=>`<div class="pl"><i>${i+1}</i><code>${esc(l)||' '}</code></div>`).join('')}
const S={cmp:[],swp:[],srt:new Set(),rng:null,msg:'',line:-1};let A=[],O=[],gen=null,timer=null,cc=0,sc=0;
const $=id=>document.getElementById(id);
function* y(m,c=[],w=[],l=-1){S.cmp=c;S.swp=w;S.msg=m;S.line=l;yield}   // l = pseudocode line to highlight
function sw(i,j){[A[i],A[j]]=[A[j],A[i]]}
const ALG={
bubble:{n:'Bubble Sort',d:'Compares two neighbors at a time and swaps them if they are in the wrong order. The biggest value slowly moves to the end.',b:'O(n)',a:'O(n²)',w:'O(n²)',sp:'O(1)',st:'Yes',*run(){const n=A.length;for(let i=0;i<n-1;i++){let s=false;for(let j=0;j<n-1-i;j++){yield*y(`Compare ${A[j]} and ${A[j+1]}`,[j,j+1],[],2);if(A[j]>A[j+1]){sw(j,j+1);s=true;yield*y(`Swap: ${A[j+1]} > ${A[j]}`,[],[j,j+1],3)}}S.srt.add(n-1-i);if(!s)break}for(let i=0;i<n;i++)S.srt.add(i);yield*y('Done! Sorted ✅')}},
selection:{n:'Selection Sort',d:'Finds the smallest value in the unsorted part and puts it at the front. Repeats for each position.',b:'O(n²)',a:'O(n²)',w:'O(n²)',sp:'O(1)',st:'No',*run(){const n=A.length;for(let i=0;i<n-1;i++){let m=i;for(let j=i+1;j<n;j++){yield*y(`Looking for the smallest value (smallest so far: ${A[m]})`,[m,j],[],3);if(A[j]<A[m])m=j}if(m!==i){sw(i,m);yield*y(`Place ${A[i]} at index ${i}`,[],[i,m],5)}S.srt.add(i)}S.srt.add(n-1);yield*y('Done! Sorted ✅')}},
insertion:{n:'Insertion Sort',d:'Takes one item at a time and inserts it into the correct place in the already-sorted part on the left.',b:'O(n)',a:'O(n²)',w:'O(n²)',sp:'O(1)',st:'Yes',*run(){const n=A.length;S.srt.add(0);for(let i=1;i<n;i++){const k=A[i];let j=i-1;yield*y(`Key = ${k}`,[i],[],1);while(j>=0&&A[j]>k){A[j+1]=A[j];yield*y(`Shift ${A[j]} to the right`,[],[j,j+1],4);j--}A[j+1]=k;for(let t=0;t<=i;t++)S.srt.add(t);yield*y(`Insert ${k} at index ${j+1}`,[],[j+1],6)}yield*y('Done! Sorted ✅')}},
quick:{n:'Quick Sort',d:'Picks a pivot, moves smaller values to its left and bigger values to its right, then repeats on each side (divide and conquer).',b:'O(n log n)',a:'O(n log n)',w:'O(n²)',sp:'O(log n)',st:'No',*run(){const self=this;function*q(l,h){if(l>=h){if(l===h)S.srt.add(l);return}const p=A[h];let i=l;S.rng=[l,h];for(let j=l;j<h;j++){yield*y(`Pivot = ${p}, compare ${A[j]}`,[j,h],[],4);if(A[j]<p){if(i!==j){sw(i,j);yield*y(`Swap ${A[i]} and ${A[j]}`,[],[i,j],5)}i++}}sw(i,h);S.srt.add(i);yield*y(`Pivot ${p} is now in its final spot (index ${i})`,[],[i,h],6);yield*q(l,i-1);yield*q(i+1,h)}yield*q(0,A.length-1);S.rng=null;A.forEach((_,i)=>S.srt.add(i));yield*y('Done! Sorted ✅')}},
counting:{n:'Counting Sort',d:'Counts how many times each value appears, then writes the values back in order. No comparisons needed.',b:'O(n+k)',a:'O(n+k)',w:'O(n+k)',sp:'O(k)',st:'Yes',*run(){const mx=Math.max(...A),c=Array(mx+1).fill(0);for(let i=0;i<A.length;i++){c[A[i]]++;yield*y(`Counting ${A[i]} → count[${A[i]}] = ${c[A[i]]}`,[i],[],3)}let k=0;for(let v=0;v<=mx;v++)while(c[v]-->0){A[k]=v;S.srt.add(k);yield*y(`Write ${v} at index ${k}`,[],[k],5);k++}yield*y('Done! Sorted ✅')}},
radix:{n:'Radix Sort (LSD)',d:'Sorts digit by digit, starting from the ones place, then tens, then hundreds, using a stable counting sort each time.',b:'O(d·(n+k))',a:'O(d·(n+k))',w:'O(d·(n+k))',sp:'O(n+k)',st:'Yes',*run(){const mx=Math.max(...A);for(let e=1;Math.floor(mx/e)>0;e*=10){const dg=v=>Math.floor(v/e)%10,c=Array(10).fill(0),o=Array(A.length);for(let i=0;i<A.length;i++){c[dg(A[i])]++;yield*y(`Digit (×${e}) of ${A[i]} = ${dg(A[i])}`,[i],[],3)}for(let i=1;i<10;i++)c[i]+=c[i-1];for(let i=A.length-1;i>=0;i--)o[--c[dg(A[i])]]=A[i];for(let i=0;i<A.length;i++){A[i]=o[i];yield*y(`Rewrite the array ordered by the digit at place ${e}`,[],[i],4)}}A.forEach((_,i)=>S.srt.add(i));yield*y('Done! Sorted ✅')}},
merge:{n:'Merge Sort',d:'Splits the array in half again and again until single items remain, then merges them back together in sorted order.',b:'O(n log n)',a:'O(n log n)',w:'O(n log n)',sp:'O(n)',st:'Yes',*run(){function*m(l,r){if(l>=r)return;const md=(l+r)>>1;yield*m(l,md);yield*m(md+1,r);S.rng=[l,r];const L=A.slice(l,md+1),R=A.slice(md+1,r+1);let i=0,j=0,k=l;while(i<L.length&&j<R.length){yield*y(`Merge: compare ${L[i]} and ${R[j]}`,[l+i,md+1+j],[],5);const fl=L[i]<=R[j];A[k]=fl?L[i++]:R[j++];yield*y(`Write ${A[k]} at index ${k}`,[],[k],fl?6:8);k++}while(i<L.length){A[k]=L[i++];yield*y(`Write ${A[k]}`,[],[k++],7)}while(j<R.length){A[k]=R[j++];yield*y(`Write ${A[k]}`,[],[k++],9)}}yield*m(0,A.length-1);S.rng=null;A.forEach((_,i)=>S.srt.add(i));yield*y('Done! Sorted ✅')}},
linear:{n:'Linear Search',d:'Checks every item one by one from the start until it finds the target. The array does not need to be sorted.',b:'O(1)',a:'O(n)',w:'O(n)',sp:'O(1)',st:'—',search:1,*run(){const t=+$('tg').value;for(let i=0;i<A.length;i++){yield*y(`Index ${i}: ${A[i]} = ${t}?`,[i],[],1);if(A[i]===t){S.srt.add(i);yield*y(`Found ${t} at index ${i}! ✅`,[],[],2);return}}yield*y(`${t} is not in the array ❌`,[],[],3)}},
binary:{n:'Binary Search',d:'Works on SORTED arrays only. Checks the middle item and throws away the half that cannot contain the target.',b:'O(1)',a:'O(log n)',w:'O(log n)',sp:'O(1)',st:'—',search:1,*run(){const t=+$('tg').value;let lo=0,hi=A.length-1;while(lo<=hi){const mid=(lo+hi)>>1;S.rng=[lo,hi];yield*y(`lo=${lo}, hi=${hi}, mid=${mid} → ${A[mid]} vs ${t}`,[mid],[],3);if(A[mid]===t){S.rng=null;S.srt.add(mid);yield*y(`Found ${t} at index ${mid}! ✅`,[],[],7);return}yield*y(A[mid]<t?`Too small, so search the right half`:`Too big, so search the left half`,[],[],A[mid]<t?4:5);if(A[mid]<t)lo=mid+1;else hi=mid-1}S.rng=null;yield*y(`${t} is not in the array ❌`,[],[],6)}}
};
function cur(){return ALG[$('alg').value]}
function newArr(){const n=+$('n').value,mx=cur().search?99:(cur().n.startsWith('Radix')?200:99);A=Array.from({length:n},()=>1+Math.floor(Math.random()*mx));if($('alg').value==='binary')A.sort((a,b)=>a-b);O=A.slice();if(cur().search&&Math.random()<.8)$('tg').value=A[Math.floor(Math.random()*n)];reset(true)}
function reset(keep){stop();$('vis').classList.remove('done');A=O.slice();gen=null;S.cmp=[];S.swp=[];S.srt=new Set();S.rng=null;S.line=-1;cc=sc=0;S.msg='Pick an algorithm and press Start.';draw();$('go').disabled=false;$('stp').disabled=false}
function draw(){const v=$('vis'),mx=Math.max(...A),lab=A.length<=25;
if(v.children.length!==A.length)v.innerHTML=A.map((_,i)=>`<div class="b" style="--i:${i}"><span></span></div>`).join('');
[...v.children].forEach((e,i)=>{let c='b';if(S.rng&&i>=S.rng[0]&&i<=S.rng[1])c+=' r';if(S.srt.has(i))c+=' d';if(S.cmp.includes(i))c+=' c';if(S.swp.includes(i))c+=' w';e.className=c;e.style.height=Math.max(3,A[i]/mx*92)+'%';e.firstChild.textContent=lab?A[i]:''});
$('msg').textContent=S.msg;document.querySelectorAll('#pseudo .pl').forEach((e,i)=>e.classList.toggle('on',i===(S.line>=0?(LM[$('alg').value]||[])[S.line]:-1)));$('cc').textContent=cc;$('sc').textContent=sc}
function step(){if(!gen)gen=cur().run.call(cur());S.cmp=[];S.swp=[];const r=gen.next();if(r.done){stop();$('vis').classList.add('done');$('go').disabled=true;$('stp').disabled=true;draw();return false}if(S.cmp.length)cc++;if(S.swp.length)sc++;draw();return true}
function loop(){if(!step())return;timer=setTimeout(loop,Math.max(8,1000-$('sp').value*9.8))}
function stop(){clearTimeout(timer);timer=null;$('go').textContent='▶ Start'}
function info(){const a=cur();showEx();$('in').textContent=a.n;$('id').innerHTML=a.d+'<div class="an">💡 '+AN[$('alg').value]+'</div>';$('ig').innerHTML=[['Best case',a.b],['Average case',a.a],['Worst case',a.w],['Extra space',a.sp],['Stable?',a.st]].map(x=>`<div>${x[0]}<b>${x[1]}</b></div>`).join('');$('tl').style.display=a.search?'flex':'none'}
$('alg').innerHTML=Object.entries(ALG).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join('');
$('alg').onchange=()=>{info();newArr()};
$('n').oninput=()=>{$('nv').textContent=$('n').value;newArr()};
$('nw').onclick=newArr;$('rs').onclick=()=>reset();
$('tg').onchange=()=>reset();
$('go').onclick=()=>{if(timer){stop()}else{$('go').textContent='⏸ Pause';loop()}};
$('stp').onclick=()=>{stop();step()};
info();newArr();

// =====================================================
//  PAGES: home  ->  algorithm menu  ->  one algorithm
//  (the page is chosen by the # in the address: #home, #algos, #bubble, #quick ...)
// =====================================================
const ORDER=Object.keys(ALG);let curView='';
function tab(t){document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.t===t));document.querySelectorAll('.panel').forEach(p=>p.hidden=p.id!=='p-'+t);if(t!=='anim')stop()}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>tab(b.dataset.t));
$('toexp').onclick=()=>tab('exp');$('tocode').onclick=()=>tab('code');
function route(){
  const h=location.hash.slice(1)||'home';
  const view=ALG[h]?'sim':h==='algos'?'algos':'home';
  document.querySelectorAll('.view').forEach(v=>v.hidden=v.id!=='v-'+view);
  document.querySelectorAll('.nav [data-v]').forEach(a=>a.classList.toggle('on',a.dataset.v===view||(view==='sim'&&a.dataset.v==='algos')));
  if(view==='sim'){
    if($('alg').value!==h){$('alg').value=h;$('alg').onchange()}
    const i=ORDER.indexOf(h);
    $('prev').href='#'+ORDER[(i+ORDER.length-1)%ORDER.length];
    $('next').href='#'+ORDER[(i+1)%ORDER.length];
    tab('anim');
  }else stop();
  if(view!==curView){curView=view;if(view==='home'){window.heroStart&&window.heroStart()}else{window.heroStop&&window.heroStop()}}
  if(h==='team')document.getElementById('team').scrollIntoView();else window.scrollTo({top:0,behavior:'instant'});
}

// Copy button for the example code
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText($('code').textContent);$('cp').textContent='Copied!'}catch(e){$('cp').textContent='Select and copy manually'}setTimeout(()=>$('cp').textContent='Copy code',1500)};

// =====================================================
//  FRONT PAGE: hero demo, flip cards, scroll effects
// =====================================================
(function () {
  // 1) Live Bubble Sort demo in the hero
  const heroBox = document.getElementById('heroBars');
  const SIZE = 16;
  heroBox.innerHTML = Array.from({length: SIZE}, (_, i) => `<i style="--i:${i}"></i>`).join('');
  const bars = [...heroBox.children];
  let a = [], run = 0;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function heroPaint(c = [], w = [], d = false) {
    bars.forEach((e, i) => {
      e.style.height = a[i] + '%';
      e.className = w.includes(i) ? 'w' : c.includes(i) ? 'c' : d ? 'd' : '';
    });
  }
  async function heroLoop() {
    const id = ++run;
    a = Array.from({length: SIZE}, () => 15 + Math.floor(Math.random() * 85));
    heroPaint();
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    await sleep(500);
    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 0; j < a.length - 1 - i; j++) {
        if (id !== run) return;
        heroPaint([j, j + 1]); await sleep(45);
        if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; heroPaint([], [j, j + 1]); await sleep(45); }
      }
    }
    if (id !== run) return;
    heroPaint([], [], true); heroBox.classList.add('done');
    await sleep(2500);
    if (id !== run) return;
    heroBox.classList.remove('done'); heroLoop();
  }
  heroBox.onclick = () => { heroBox.classList.remove('done'); heroLoop(); };
  window.heroStart = heroLoop;                                   // started by route()
  window.heroStop = () => { run++; heroBox.classList.remove('done'); };

  // 2) Flip the member cards (click or press Enter)
  document.querySelectorAll('.pc').forEach(c => {
    c.onclick = () => c.classList.toggle('flip');
    c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } };
  });

  // 3) Sections fade in while scrolling + number count-up
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    e.target.querySelectorAll('[data-n]').forEach(b => {
      const n = +b.dataset.n; let k = 0;
      const t = setInterval(() => { b.textContent = ++k; if (k >= n) clearInterval(t); }, 90);
    });
  }), {threshold: .15});
  document.querySelectorAll('.rev').forEach(s => io.observe(s));
})();

window.addEventListener('hashchange',route);
route();
