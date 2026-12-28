import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Student } from './components/student/student';
import { StudentDetails } from './components/student-details/student-details';
export const routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
    },
    {
        path: 'home',
        component: Home,
    },
    {
        path: 'about',
        component: About
    },
    {
        path: 'contact',
        component: Contact
    },
    {
        path: 'student',
        component: Student,
    },
    {
        path: 'student/:id',
        component: StudentDetails
    }
];
