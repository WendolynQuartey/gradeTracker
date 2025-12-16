# Grade Tracker


## Main Function - `getLearnerData(course, ag, submissions)`
- throws an error if the course id doesn't match the id of the course in the ag object
- calls all helper functions in order to output an array of objects which hold each student's id, grade average, and score on each individual assignment


## Helper Functions
- `getLeanerId(studentArray)` - loops through the entire studentArray array to print out all the Learners' Ids in an array.
- `getSubmission(learnerId, submissions)` - loops through studentArray array and learnerId to ouput an array of each learner's submissions.
- `getLearnerScore(studentArray)` - loops through both the studentArray array and AssignmentGroup object to output the scores of each learner's assignemnt in an object with the totalScore and totalPointsPossible.
- `getLearnerAverage(totalScore, totalPointsPossible)` -  returns totalScore divided by totalPointsPossible which is the student's totalAverage.