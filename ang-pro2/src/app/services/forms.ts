import { Injectable } from '@angular/core';

@Injectable({
    providedIn:'root'
})
export class Forms {
    private storageKey='students'
getStudents():any[]{
    if (typeof localStorage === 'undefined') {
        return [];
    }
    const data=localStorage.getItem(this.storageKey)
    return data?JSON.parse(data):[]
}
addStudent(student:any){
    if (typeof localStorage === 'undefined') {
        return;
    }
    const students=this.getStudents();
    students.push(student)
    localStorage.setItem(this.storageKey,JSON.stringify(students));
}
}