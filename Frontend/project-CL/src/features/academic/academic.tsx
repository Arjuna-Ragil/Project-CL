import { useState } from 'react';
import Header from "../../components/Header";
import SubjectColumn from "./components/SubjectColumn";
import type { TaskProps } from "./components/TaskCard";
import { Search } from 'lucide-react';

// Dummy Data
const DUMMY_DATA = [
    {
        subject: "Mathematics",
        tasks: [
            { id: '1', title: 'Calculus Assignment 3', deadline: 'Oct 15, 2025', type: 'Assignment', status: 'Pending' },
            { id: '2', title: 'Midterm Exam', deadline: 'Oct 20, 2025', type: 'Exam', status: 'Pending' },
            { id: '6', title: 'Midterm Exam', deadline: 'Oct 20, 2025', type: 'Exam', status: 'Pending' },
            { id: '7', title: 'Midterm Exam', deadline: 'Oct 20, 2025', type: 'Exam', status: 'Pending' },
        ]
    },
    {
        subject: "Physics",
        tasks: [
            { id: '3', title: 'Lab Report: Kinematics', deadline: 'Oct 12, 2025', type: 'Assignment', status: 'Done' },
        ]
    },
    {
        subject: "Computer Science",
        tasks: [
            { id: '4', title: 'Final Project Proposal', deadline: 'Nov 1, 2025', type: 'Project', status: 'In Progress' },
            { id: '5', title: 'Data Structures Quiz', deadline: 'Oct 18, 2025', type: 'Quiz', status: 'Pending' },
        ]
    },
    {
        subject: "English Literature",
        tasks: []
    }
];

export default function Academic() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [sortBy, setSortBy] = useState('Date');

    return (
        <div className="min-h-screen h-full w-full flex flex-col bg-white overflow-hidden">
            <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex-none w-full">
                <Header title="Academic" subtitle="Manage your studies" />

                <div className="flex flex-col w-full gap-5">
                    {/* Search */}
                    <div className="flex flex-row group items-center w-full p-2 gap-5 bg-slate-50 border border-slate-200 rounded-lg">
                        <Search />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="outline-none w-full"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    {/* Filter and Sort */}
                    <div className="flex flex-row gap-5">
                        <select
                            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Done</option>
                        </select>
                        <select
                            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="Date">Sort by Date</option>
                            <option value="Priority">Sort by Priority</option>
                        </select>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-sm cursor-not-allowed opacity-80 whitespace-nowrap">
                            + New Task
                        </button>
                    </div>
                </div>
            </div>

            {/* Kanban Board Area */}
            <div className="flex-1 p-4 w-full ">
                <div className="flex h-full gap-6 w-full overflow-x-scroll p-2">
                    {DUMMY_DATA.map((data) => (
                        <SubjectColumn
                            key={data.subject}
                            subjectName={data.subject}
                            tasks={data.tasks as TaskProps[]}
                        />
                    ))}
                    {/* Add Subject Placeholder */}
                    <div className="min-w-[300px] shrink-0 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-xl hover:border-slate-300 hover:bg-slate-50 cursor-pointer transition-all">
                        <span className="text-slate-400 font-medium">+ Add Subject</span>
                    </div>
                </div>
            </div>
        </div>
    )
}