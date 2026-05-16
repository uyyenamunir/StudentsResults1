// ============================================
// STUDENT RESULT MANAGEMENT SYSTEM
// Complete JavaScript File
// ============================================

// ========== WELCOME MESSAGE ==========
// This runs when page loads
let userName = prompt("What is your name?");

if(userName && userName !== "") {
    alert("Hello " + userName + "! Welcome to Student Results!");
    // Add blue welcome heading
    let welcomeDiv = document.getElementById('welcomeMessage');
    if(welcomeDiv) {
        welcomeDiv.innerHTML = "<h2 style='text-align: center; color: blue; background: #e3f2fd; padding: 10px; border-radius: 10px;'>🎉 Welcome " + userName + "! 🎉</h2>";
    }
} else {
    let welcomeDiv = document.getElementById('welcomeMessage');
    if(welcomeDiv) {
        welcomeDiv.innerHTML = "<h2 style='text-align: center; color: gray;'>👋 Welcome Guest!</h2>";
    }
}

// ========== SEARCH STUDENT FUNCTION ==========
function searchStudent() {
    let searchName = prompt("Enter student name to search (Eman, Kashaf, Uyyena, Areeba, Sundas):");
    
    // If user clicks cancel or enters nothing
    if(!searchName || searchName === "") {
        alert("Please enter a student name!");
        return;
    }
    
    // Get all student rows
    let rows = document.querySelectorAll('tbody tr');
    let found = false;
    
    // First, reset all row colors (remove previous highlights)
    for(let row of rows) {
        row.style.backgroundColor = "";
    }
    
    // Now search for the student
    for(let row of rows) {
        let studentName = row.cells[0].innerText.toLowerCase();
        let searchTerm = searchName.toLowerCase();
        
        if(studentName === searchTerm) {
            // Found the student
            alert("✅ Found: " + searchName);
            row.style.backgroundColor = "yellow";
            row.style.transition = "background-color 0.5s";
            // Scroll to the student
            row.scrollIntoView({ behavior: 'smooth', block: 'center' });
            found = true;
            break;
        }
    }
    
    if(!found) {
        alert("❌ Student '" + searchName + "' not found!\n\nAvailable students: Eman, Kashaf, Uyyena, Areeba, Sundas");
    }
}

// ========== GRADE MESSAGE FUNCTION ==========
function showGradeMessage() {
    let grade = prompt("Enter grade (A, B, C, F):");
    
    if(!grade || grade === "") {
        alert("Please enter a grade!");
        return;
    }
    
    grade = grade.toUpperCase(); // Convert to uppercase
    
    if(grade === 'A') {
        alert("🌟 EXCELLENT! Great job! Keep it up! 🌟");
    } else if(grade === 'B') {
        alert("👍 GOOD JOB! You're doing well! 👍");
    } else if(grade === 'C') {
        alert("📚 KEEP WORKING HARD! You can improve! 📚");
    } else if(grade === 'F') {
        alert("⚠️ NEED IMPROVEMENT! Don't give up, keep trying! ⚠️");
    } else {
        alert("❌ INVALID GRADE! Please enter A, B, C, or F");
    }
}

// ========== CLICK COUNTER ==========
let clickCount = 0;

function countClicks() {
    clickCount++;
    let message = "🔢 You clicked " + clickCount + " time";
    message += clickCount === 1 ? "!" : "s!";
    alert(message);
    
    // Optional: Change button text
    let buttons = document.querySelectorAll('button');
    for(let btn of buttons) {
        if(btn.textContent.includes('Click Counter') || btn.textContent.includes('Clicked')) {
            btn.textContent = "🔢 Clicked " + clickCount + " times";
            break;
        }
    }
}

// ========== SHOW ALL STUDENTS (EXTRA FEATURE) ==========
function showAllStudents() {
    let rows = document.querySelectorAll('tbody tr');
    let studentList = "📋 STUDENT LIST:\n\n";
    let count = 1;
    
    if(rows.length === 0) {
        alert("No students found!");
        return;
    }
    
    for(let row of rows) {
        let name = row.cells[0].innerText;
        let subject = row.cells[1].innerText;
        let grade = row.cells[2].innerText;
        studentList += count + ". " + name + " - " + subject + " (" + grade + ")\n";
        count++;
    }
    
    studentList += "\n✅ Total Students: " + (count-1);
    alert(studentList);
}

// ========== RESET HIGHLIGHTS ==========
function resetHighlights() {
    let rows = document.querySelectorAll('tbody tr');
    for(let row of rows) {
        row.style.backgroundColor = "";
    }
    alert("All highlights have been removed!");
}

// ========== SHOW STATISTICS ==========
function showStatistics() {
    let rows = document.querySelectorAll('tbody tr');
    let total = rows.length;
    let passCount = 0;
    let failCount = 0;
    let gradeCount = {
        'A': 0,
        'B': 0,
        'B-': 0,
        'F': 0
    };
    
    for(let row of rows) {
        let grade = row.cells[2].innerText;
        let remarks = row.cells[4].innerText;
        
        if(remarks === 'Pass') {
            passCount++;
        } else {
            failCount++;
        }
        
        if(gradeCount[grade] !== undefined) {
            gradeCount[grade]++;
        }
    }
    
    let passRate = (passCount / total) * 100;
    
    let statsMessage = "📊 CLASS STATISTICS 📊\n";
    statsMessage += "========================\n";
    statsMessage += "Total Students: " + total + "\n";
    statsMessage += "Pass: " + passCount + "\n";
    statsMessage += "Fail: " + failCount + "\n";
    statsMessage += "Pass Rate: " + passRate.toFixed(1) + "%\n\n";
    statsMessage += "Grade Distribution:\n";
    statsMessage += "A: " + gradeCount['A'] + " students\n";
    statsMessage += "B: " + gradeCount['B'] + " students\n";
    statsMessage += "B-: " + gradeCount['B-'] + " students\n";
    statsMessage += "F: " + gradeCount['F'] + " students";
    
    alert(statsMessage);
}

// ========== ADD DOUBLE-CLICK FEATURE TO ROWS ==========
function addDoubleClickFeature() {
    let studentRows = document.querySelectorAll('tbody tr');
    for(let row of studentRows) {
        row.addEventListener('dblclick', function() {
            let name = this.cells[0].innerText;
            let subject = this.cells[1].innerText;
            let grade = this.cells[2].innerText;
            let attendance = this.cells[3].innerText;
            let remarks = this.cells[4].innerText;
            
            let details = "📋 STUDENT DETAILS:\n\n";
            details += "Name: " + name + "\n";
            details += "Subject: " + subject + "\n";
            details += "Grade: " + grade + "\n";
            details += "Attendance: " + attendance + "\n";
            details += "Remarks: " + remarks;
            
            alert(details);
        });
        // Add cursor pointer to show rows are clickable
        row.style.cursor = "pointer";
    }
}

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', function(event) {
    // Press 'S' key to search
    if(event.key === 's' || event.key === 'S') {
        event.preventDefault();
        searchStudent();
    }
    // Press 'G' key for grade message
    else if(event.key === 'g' || event.key === 'G') {
        event.preventDefault();
        showGradeMessage();
    }
    // Press 'A' key for all students
    else if(event.key === 'a' || event.key === 'A') {
        event.preventDefault();
        showAllStudents();
    }
    // Press 'R' key to reset highlights
    else if(event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        resetHighlights();
    }
    // Press 'Ctrl + H' for statistics
    else if(event.ctrlKey && event.key === 'h') {
        event.preventDefault();
        showStatistics();
    }
});

// ========== UPDATE TOTAL STUDENTS IN FOOTER ==========
function updateTotalStudents() {
    let totalStudents = document.querySelectorAll('tbody tr').length;
    let footer = document.querySelector('tfoot td');
    
    if(footer) {
        let passCount = 0;
        let failCount = 0;
        
        document.querySelectorAll('tbody tr').forEach(row => {
            if(row.cells[4].innerText === 'Pass') {
                passCount++;
            } else {
                failCount++;
            }
        });
        
        footer.innerHTML = `<strong>Total Students: ${totalStudents}</strong> | Pass: ${passCount} | Fail: ${failCount}`;
        footer.setAttribute('colspan', '5');
        footer.style.textAlign = 'center';
    }
}

// ========== INITIALIZE ALL FEATURES WHEN PAGE LOADS ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log("✅ JavaScript loaded successfully!");
    console.log("Total students: " + document.querySelectorAll('tbody tr').length);
    
    // Add double-click feature
    addDoubleClickFeature();
    
    // Update footer
    updateTotalStudents();
    
    // Add instruction message
    addInstructionMessage();
});

// ========== ADD INSTRUCTION MESSAGE ==========
function addInstructionMessage() {
    let instructionDiv = document.createElement('div');
    instructionDiv.style.cssText = `
        background: #e8f5e9;
        padding: 10px;
        margin: 10px auto;
        border-radius: 5px;
        text-align: center;
        max-width: 800px;
        color: #2e7d32;
        font-size: 14px;
        border: 1px solid #a5d6a7;
    `;
    instructionDiv.innerHTML = `
        💡 <strong>Tips:</strong> 
        🔍 Click "Search Student" or press 'S' key | 
        📊 Double-click any row for details | 
        ⌨️ Press 'R' to reset highlights
    `;
    
    let table = document.querySelector('table');
    if(table && table.parentNode) {
        table.parentNode.insertBefore(instructionDiv, table);
    }
}

// ========== EXPORT DATA TO CSV ==========
function exportToCSV() {
    let rows = document.querySelectorAll('tbody tr');
    let csvContent = "Name,Subject,Grade,Attendance,Remarks\n";
    
    for(let row of rows) {
        let rowData = [];
        for(let i = 0; i < 5; i++) {
            let cellData = row.cells[i].innerText;
            // Remove commas from data to avoid CSV issues
            if(cellData.includes(',')) {
                cellData = '"' + cellData + '"';
            }
            rowData.push(cellData);
        }
        csvContent += rowData.join(',') + '\n';
    }
    
    // Create download link
    let blob = new Blob([csvContent], {type: 'text/csv'});
    let link = document.createElement('a');
    let url = URL.createObjectURL(blob);
    link.href = url;
    link.download = 'student_results_' + new Date().toISOString().slice(0,19) + '.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    alert("✅ Data exported to CSV successfully!");
}