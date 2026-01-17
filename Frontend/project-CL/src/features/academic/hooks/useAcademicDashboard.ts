import { useState, useEffect } from 'react';
import { academicService, type Subject, type Task } from '../services/academicService';

export interface AcademicMetrics {
    gpa: number;
    totalSks: number;
    pendingTasks: number;
    upcomingDeadlines: Task[];
}

export const useAcademicDashboard = () => {
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [metrics, setMetrics] = useState<AcademicMetrics>({
        gpa: 0,
        totalSks: 0,
        pendingTasks: 0,
        upcomingDeadlines: []
    });

    const refreshData = async () => {
        setLoading(true);
        try {
            const [subjectData, taskData] = await Promise.all([
                academicService.getSubjects(),
                academicService.getTasks()
            ]);

            setSubjects(subjectData);
            setTasks(taskData);

            calculateMetrics(subjectData, taskData);
        } catch (err) {
            console.error("Failed to fetch academic data", err);
            setError("Failed to load academic data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refreshData();
    }, []);

    const calculateMetrics = (subs: Subject[], tasks: Task[]) => {
        // Calculate GPA
        let totalPoints = 0;
        let totalSks = 0;

        subs.forEach(sub => {
            const sks = parseInt(sub.sks) || 0;
            const points = getGradePoints(sub.grade);

            // Only count if grade is valid (not empty/in-progress if applicable)
            // Assuming empty grade means in progress, maybe don't count? 
            // For now, if we have a grade, we count it.
            if (sub.grade && sks > 0) {
                totalPoints += points * sks;
                totalSks += sks;
            }
        });

        const gpa = totalSks > 0 ? totalPoints / totalSks : 0;

        // Calculate Pending Tasks
        const pending = tasks.filter(t => t.status !== 'Completed' && t.status !== 'Done');

        // Get upcoming deadlines (next 7 days)
        const now = new Date();
        const nextWeek = new Date();
        nextWeek.setDate(now.getDate() + 7);

        const upcoming = pending.filter(t => {
            const deadline = new Date(t.deadline);
            return deadline >= now && deadline <= nextWeek;
        }).sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

        setMetrics({
            gpa,
            totalSks,
            pendingTasks: pending.length,
            upcomingDeadlines: upcoming
        });
    };

    const getGradePoints = (grade: string): number => {
        switch (grade.toUpperCase()) {
            case 'A': return 4.0;
            case 'A-': return 3.7;
            case 'B+': return 3.3;
            case 'B': return 3.0;
            case 'B-': return 2.7;
            case 'C+': return 2.3;
            case 'C': return 2.0;
            case 'D': return 1.0;
            default: return 0.0;
        }
    };

    return { metrics, loading, error, subjects, tasks, refreshData };
};
