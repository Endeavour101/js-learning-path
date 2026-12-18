function initList() {
  return {
    head: null,
    length: 0,
  };
}

function isEmpty(list) {
  return list.length === 0;
}

function add(list, element) {
  const node = { element, next: null };

  if (isEmpty(list)) {
    list.head = node;
  } else {
    let current = list.head;
    while (current.next !== null) {
      current = current.next;
    }
    current.next = node;
  }

  list.length++;
}

function remove(list, element) {
  let previous = null;
  let current = list.head;

  while (current !== null && current.element !== element) {
    previous = current;
    current = current.next;
  }

  if (current === null) return;

  if (previous !== null) {
    previous.next = current.next;
  } else {
    list.head = current.next;
  }

  list.length--;
}

function contains(list, element) {
  let current = list.head;

  while (current !== null && current.element !== element) {
    current = current.next;
  }
  return current !== null;
}

function getAt(list, index) {
  /*   let current = list.head;
  let currentIndex = 0;
  while (current !== null && currentIndex !== index) {
    current = current.next;
    currentIndex++;
  }
  if (current === null) {
    return undefined;
  } else {
    return current.element;
  } */

  if (index < 0 || index >= list.length) {
    return undefined;
  }

  let current = list.head;
  let currentIndex = 0;

  while (current !== null && currentIndex < index) {
    current = current.next;
    currentIndex++;
  }

  return current.element;
}

function insertAt(list, index, element) {}

function removeAt(list, index) {}

function clear(list) {}
