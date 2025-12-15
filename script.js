// The provided course information.
const CourseInfo = {
  id: 451,
  name: "Introduction to JavaScript"
};

// The provided assignment group.
const AssignmentGroup = {
  id: 12345,
  name: "Fundamentals of JavaScript",
  course_id: 451,
  group_weight: 25,
  assignments: [
    {
      id: 1,
      name: "Declare a Variable",
      due_at: "2023-01-25",
      points_possible: 50
    },
    {
      id: 2,
      name: "Write a Function",
      due_at: "2023-02-27",
      points_possible: 150
    },
    {
      id: 3,
      name: "Code the World",
      due_at: "3156-11-15",
      points_possible: 500
    }
  ]
};

// The provided learner submission data.
const LearnerSubmissions = [
  {
    learner_id: 125,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-25",
      score: 47
    }
  },
  {
    learner_id: 125,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-02-12",
      score: 150
    }
  },
  {
    learner_id: 125,
    assignment_id: 3,
    submission: {
      submitted_at: "2023-01-25",
      score: 400
    }
  },
  {
    learner_id: 132,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-24",
      score: 39
    }
  },
  {
    learner_id: 132,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-03-07",
      score: 140
    }
  }
];

function getLearnerData(course, ag, submissions) {
  // here, we would process this data to achieve the desired result.
  const result = []
  // Create a loop that runs through the length of LearnerSubmissions
  // Get the learner's id at each index of LearnerSubmissions
  // At each iteration output the learner's id as an object 
  // for (let i = 0; i < submissions.length; i++){
  //   let studentObject = {};
  //   studentObject['id'] = getLeanerId(submissions);
  //   studentObject[i] = getLearnerScore();
  //   result.push(studentObject);
  // }
  return result;
}

const result = getLearnerData(CourseInfo, AssignmentGroup, LearnerSubmissions);

// console.log(result);




// const result = [
//     {
//       id: 125,
//       avg: 0.985, // (47 + 150) / (50 + 150)
//       1: 0.94, // 47 / 50
//       2: 1.0 // 150 / 150
//     },
//     {
//       id: 132,
//       avg: 0.82, // (39 + 125) / (50 + 150)
//       1: 0.78, // 39 / 50
//       2: 0.833 // late: (140 - 15) / 150
//     }
//  ];

// Function Description
// // while i  is less than the length of studentArray, get the value of the learner's id at i


function getLearnerScore(studentArray) {
  // Get Assignment id from each learner's submission
  // If the assignment is not due yet ignore that assignment
  // Matches the assignment's id to learner's assignment id 
  // Divide the assignment score by the learner's score
  let studentScore = [];
  for (let i = 0; i < studentArray.length; i++) {
    for (let x = 0; x < AssignmentGroup.assignments.length; x++) {
      if (studentArray[i].assignment_id == AssignmentGroup.assignments[x].id) {
        console.log("Student assignment id:", studentArray[i].assignment_id);
        console.log("Assignment Id: ", AssignmentGroup.assignments[x].id);
        console.log("Student Submission: ", studentArray[i].submission.submitted_at);
         console.log("Due Date; ", AssignmentGroup.assignments[x].due_at);
        if (studentArray[i].submission.submitted_at <= AssignmentGroup.assignments[x].due_at) {
          studentScore.push(studentArray[i].submission.score / AssignmentGroup.assignments[x].points_possible);
          console.log("Is Submission Due Yet: ", studentArray[i].submission.submitted_at <= AssignmentGroup.assignments[x].due_at);
        }
      }
    }
  }
  return studentScore;
}

getLearnerScore(LearnerSubmissions);


function getLeanerId(studentArray) {
  let currentStudentId = [];
  for (let i = 0; i < studentArray.length; i++) {
    // console.log("i; ", i);
    // console.log("IdArray at I: ", currentStudentId);
    // // console.log("currentStudentId[i]", currentStudentId[i]);
    // console.log("studentArray[i].learner_id: ", studentArray[i].learner_id);
    if (!currentStudentId.includes(studentArray[i].learner_id)) {
      currentStudentId.push(studentArray[i].learner_id);
    }
  }
  return currentStudentId;
}

// console.log(getLeanerId(LearnerSubmissions));