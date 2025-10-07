/**
 * Concatenates two or more strings together
 * @param {...string} strings - The strings to concatenate
 * @returns {string} The concatenated string
 * @throws {TypeError} If any argument is not a string
 */
function concatStrings(...strings) {
  // Check if all arguments are strings
  for (let i = 0; i < strings.length; i++) {
    if (typeof strings[i] !== 'string') {
      throw new TypeError(`Argument at index ${i} is not a string. Expected string, got ${typeof strings[i]}`);
    }
  }
  
  // Concatenate all strings
  return strings.join('');
}

/**
 * Concatenates strings with a separator
 * @param {string} separator - The separator to use between strings
 * @param {...string} strings - The strings to concatenate
 * @returns {string} The concatenated string with separators
 * @throws {TypeError} If separator or any string argument is not a string
 */
function concatStringsWithSeparator(separator, ...strings) {
  if (typeof separator !== 'string') {
    throw new TypeError(`Separator must be a string. Expected string, got ${typeof separator}`);
  }
  
  // Check if all string arguments are strings
  for (let i = 0; i < strings.length; i++) {
    if (typeof strings[i] !== 'string') {
      throw new TypeError(`Argument at index ${i} is not a string. Expected string, got ${typeof strings[i]}`);
    }
  }
  
  return strings.join(separator);
}

// Export functions for use in other modules
module.exports = {
  concatStrings,
  concatStringsWithSeparator
};

// Example usage (uncomment to test)
// console.log(concatStrings('Hello', ' ', 'World', '!')); // "Hello World!"
// console.log(concatStringsWithSeparator(' - ', 'Apple', 'Banana', 'Orange')); // "Apple - Banana - Orange"