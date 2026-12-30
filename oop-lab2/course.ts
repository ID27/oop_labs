class Course {
  private capacity = 30;
  private enrolledStudents: string[] = [];
  private registrationOpen = true;

  enroll(student: string): boolean {
    if (!this.registrationOpen) return false;
    if (this.enrolledStudents.includes(student)) return false;
    if (this.enrolledStudents.length >= this.capacity) return false;
    this.enrolledStudents.push(student);
    return true;
  }

  closeRegistration(): void {
    this.registrationOpen = false;
  }

  withdraw(student: string): boolean {
    const index = this.enrolledStudents.indexOf(student);
    if (index < 0) return false;
    this.enrolledStudents.splice(index, 1);
    return true;
  }

  getEnrollmentCount(): number {
    return this.enrolledStudents.length;
  }
}

const oop = new Course();
const databases = new Course();
console.log(oop.enroll("Awa"), oop.enroll("Mamadou"), databases.enroll("Fatou"));
console.log(oop.getEnrollmentCount(), databases.getEnrollmentCount());
console.log(oop.enroll("Awa"));
oop.closeRegistration();
console.log(oop.enroll("Ousmane"));
console.log(oop.withdraw("Mamadou"), oop.withdraw("Mamadou"));
