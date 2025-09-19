class Student {
  constructor(id, name, age, course) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.course = course;
  }
}

class Instructor {
  constructor(id, name, subject) {
    this.id = id;
    this.name = name;
    this.subject = subject;
  }
}

async function displayAllData() {
  const outputDiv = document.getElementById('output');
  
  try {
    const response = await fetch('./data/students.json');
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();

    outputDiv.innerHTML = '';


    const studentsTitle = document.createElement('h3');
    studentsTitle.textContent = 'Students:';
    outputDiv.appendChild(studentsTitle);
    const studentsList = document.createElement('ul');
    data.students.forEach(student => {
      const li = document.createElement('li');
      if (student.age > 21) {
        li.innerHTML = `${student.name} (${student.age}) - ${student.course} *`;
      } else {
        li.textContent = `${student.name} (${student.age}) - ${student.course}`;
      }
      studentsList.appendChild(li);
    });
    outputDiv.appendChild(studentsList);

    const coursesTitle = document.createElement('h3');
    coursesTitle.textContent = 'Courses:';
    outputDiv.appendChild(coursesTitle);
    const coursesList = document.createElement('ul');
    data.courses.forEach(course => {
      const li = document.createElement('li');
      li.textContent = `${course.title}: ${course.description}`;
      coursesList.appendChild(li);
    });
    outputDiv.appendChild(coursesList);

    const instructorsTitle = document.createElement('h3');
    instructorsTitle.textContent = 'Instructors:';
    outputDiv.appendChild(instructorsTitle);
    const instructorsList = document.createElement('ul');
    data.instructors.forEach(instructor => {
      const li = document.createElement('li');
      li.textContent = `${instructor.name} - ${instructor.subject}`;
      instructorsList.appendChild(li);
    });
    outputDiv.appendChild(instructorsList);

    const studentCourseTitle = document.createElement('h3');
    studentCourseTitle.textContent = 'Student to Course Match:';
    outputDiv.appendChild(studentCourseTitle);
    const studentCourseList = document.createElement('ul');
    data.students.forEach(student => {
      const course = data.courses.find(c => c.title === student.course);
      const li = document.createElement('li');
      if (course) {
        li.textContent = `${student.name} → ${course.title} → ${course.description}`;
      }
      studentCourseList.appendChild(li);
    });
    outputDiv.appendChild(studentCourseList);

    const courseInstructorTitle = document.createElement('h3');
    courseInstructorTitle.textContent = 'Course to Instructor Match:';
    outputDiv.appendChild(courseInstructorTitle);
    const courseInstructorList = document.createElement('ul');
    data.courses.forEach(course => {
      const instructor = data.instructors.find(i => i.subject.includes(course.title));
      const li = document.createElement('li');
      if (instructor) {
        li.textContent = `${course.title} → Taught by ${instructor.name}`;
      }
      courseInstructorList.appendChild(li);
    });
    outputDiv.appendChild(courseInstructorList);

  } catch (error) {
    console.error('Error fetching or displaying data:', error);
    outputDiv.textContent = 'Failed to load data. Please ensure your students.json file is in a folder named "data" and you are running a local server.';
  }
}

displayAllData();