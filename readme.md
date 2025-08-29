# getElementById : find the unique id that contain in html code 

# getElementsByClassName:
find the element with class name. class name can be multiple and same. 

# querySelector :
select the 1st element from css selector 

# querySelectorALL :
select all the elements from css selector 

# create and insert a new element into the DOM:
1/ document.createElement('tag name')
2/ use append child, append to append with parent element .

# Event Bubbling
Event bubbling means when an event happens on an element, it first runs on that element, then bubbles up (propagates) to its parent, then grandparent, and so on until it reaches 

# Event Delegation:
Instead of adding an event listener to many child elements, you add one listener to their parent then parents catches the event by event bubbling.
. improve perfomance,
. clear code

# preventDefault():
stops the defult action of a event  from happening.

# event.stopPropagation()
stops the bubbling up the Dom tree