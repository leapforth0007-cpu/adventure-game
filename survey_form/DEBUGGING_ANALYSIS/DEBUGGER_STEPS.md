# Debugging Analysis

**Project:** Letters to 2050 - Time Capsule Survey  
**Student:** Jaskeerat Singh  
**Course:** COMP-2230 - Front-End Development  
**Date:** December 17, 2026

## Breakpoint 1: Form Validation

**Function:** `validateForm()`  
**Breakpoint:** Line 76

### Before Execution

I placed a breakpoint on line 76 to check the full name validation. I filled out the survey and clicked the Submit Contribution button. The debugger paused before checking the name.

I checked the local variables in the Scope section. The full name contained a value, and the `valid` variable was set to `true`.

![Before validation](01_validation_before.png)

### After Execution

I pressed F10 to step over the validation condition. The debugger moved to line 81. Since the name was not empty, the `valid` variable remained `true`.

This showed that the name validation was working correctly for the entered name.

![After validation](02_validation_after.png)

## Breakpoint 2: Dynamic Table

**Function:** `addContribution()`  
**Breakpoint:** Line 137

### Before Execution

I placed a breakpoint on line 137 before adding the new row to the table. The debugger showed that the `values` array contained eight survey answers and that the `row` variable contained a table row.

The new contribution was not displayed in the table yet.

![Before adding table row](03_table_before.png)

### After Execution

I pressed F10 to execute the `appendChild()` statement. The debugger moved to line 138, and the submitted survey information appeared in the table.

This showed that the JavaScript successfully added the new row to the HTML table.

![After adding table row](04_table_after.png)

## Breakpoint 3: LocalStorage

**Function:** `saveContributions()`  
**Breakpoint:** Line 142

### Before Execution

I placed a breakpoint on line 142 before the `localStorage.setItem()` statement. I submitted another survey response, and the debugger paused inside the `saveContributions()` function.

The function uses `JSON.stringify()` to convert the contributions array into a string before saving it.

![Before saving data](05_storage_before.png)

### After Execution

I pressed F10 to execute the storage statement. The debugger moved to line 146 without stopping on an exception.

This showed that the storage statement completed. The saved data can be checked by refreshing the website or inspecting LocalStorage in Developer Tools.

![After saving data](06_storage_after.png)

## Conclusion

This debugging activity helped me understand how JavaScript executes one step at a time. I learned how to use breakpoints, inspect variables and follow the execution of functions. I also observed how form validation, dynamic table creation and LocalStorage work in my survey project.