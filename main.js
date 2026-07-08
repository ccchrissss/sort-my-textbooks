// sort a list of textbooks by subject.
// sorting should NOT be case sensitive
  // make them all the same case before sorting
// do they need to be returned in their original case?

// pass in an array of textbooks
// return a sorted array (sorted NOT case sensitive)

// sorter(['Math', 'Science', 'History', 'reading'])
// results in ['History', 'Math', 'reading', 'Science']

// sorter(['english', 'Arabic', 'spanish', 'german'])
// results in ['Arabic', 'english', 'german', 'spanish']

// call the sort method on the textbooks array
// return that sorted array

function sorter(textbooks) {

  return textbooks.sort( (a, b) => a.toLowerCase() > b.toLowerCase() ? 1 : -1 )
}

console.log(sorter(['Math', 'Science', 'History', 'reading']))
console.log(sorter(['english', 'Arabic', 'spanish', 'german']))
console.log(sorter(['Algebra', 'history', 'Geometry', 'english']))