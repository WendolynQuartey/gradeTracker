# Grade Tracker

## Helper Functions
- `getLeanerId(studentArray)` - runs through the entire LearnerSubmissions object to print out all the Learners' Ids in an array
- `getLearnerScore(studentArray)` - loops through both the LearnerSubmissions and AssignmentGroup objects to match the group of assignment ids to the right student's assignement id. It then divides that students score by the points_possible based on if the assignement is submitted on the same date or before today's date which is 2025-12-15. If the assignment is late then the student's score gets 10% taken off and is then divided by the points_possible. This ouputs an array of totalStudentScore. 
- `getLearnerAverage(studentArray)` - loops through both the LearnerSubmissions and AssignmentGroup objects 