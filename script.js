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
  if (course.id !== ag.course_id) {
    throw new Error("Course mismatch");
  }
  const result = [];
  let learnerId = getLeanerId(submissions);
  for (let i = 0; i < learnerId.length; i++){
    let studentSubmissions = getSubmissions(learnerId[i], submissions);
    let scoreData = getLearnerScore(studentSubmissions);
    let average = getLearnerAverage(scoreData.totalScore,scoreData.totalPointsPossible);

    result.push({id: learnerId[i], avg: average, ...scoreData.scores});
  }
  return result;
}

const result = getLearnerData(CourseInfo, AssignmentGroup, LearnerSubmissions);

console.log(result);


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


function getLearnerAverage(totalScore, totalPointsPossible) {
  if (totalPointsPossible === 0){
    throw new Error("No points can be given!");
  }

  return totalScore / totalPointsPossible;
}


 // Get Assignment id from each learner's submission
  // Matches the assignment's id to learner's assignment id 
 // If the assignment is not due yet ignore that assignment
 // Substract 10% of student score if late
 // Divide the assignment score by the learner's score


function getLearnerScore(studentArray) {
  let scores = {};
  let totalScore = 0;
  let totalPointsPossible = 0;
  for (let i = 0; i < studentArray.length; i++) {
    for (let x = 0; x < AssignmentGroup.assignments.length; x++) {
      if (studentArray[i].assignment_id === AssignmentGroup.assignments[x].id) {
        let studentAssignment = AssignmentGroup.assignments[x];
        
        if (studentAssignment.due_at > "2025-12-15"){ 
          continue;
        }
        let studentScore = studentArray[i].submission.score;
        if (studentArray[i].submission.submitted_at > studentAssignment.due_at) {
          studentScore -= studentScore * 0.10;
        }

        scores[studentAssignment.id] = studentScore / studentAssignment.points_possible;
        totalScore += studentScore;
        totalPointsPossible += studentAssignment.points_possible;
      }
    }
  }
  return {scores, totalScore, totalPointsPossible };
}

function getSubmissions(learnerId, studentArray) {
  let allSubmissions = [];

  for (let i = 0; i < studentArray.length; i++) {
    if (studentArray[i].learner_id === learnerId) {
      allSubmissions.push(studentArray[i]);
    }
  }

  return allSubmissions;
}


function getLeanerId(studentArray) {
  let ids = [];
  for (let i of studentArray) {
    if (!ids.includes(i.learner_id)) {
      ids.push(i.learner_id);
    }
  }
  return ids;
}
