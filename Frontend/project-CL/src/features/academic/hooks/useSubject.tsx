import { createContext, useContext, useEffect, useState } from "react";
import { academicService, type Subject, type Task, type Note } from "../services/academicService";

interface SubjectContextType {
    subjects: Subject[]
    tasks: Task[]
    loading: boolean
    error: string | null
    refetch: () => Promise<void>
    updateSubject: (id: number, name: string, color: string, category: string, dosen: string, room: string, schedule: string, status: string, grade: string, sks: string, semester: string) => Promise<void>
    deleteSubject: (id: number) => Promise<void>
    createSubject: (name: string, color: string, category: string, dosen: string, room: string, schedule: string, status: string, grade: string, sks: string, semester: string) => Promise<void>
    createTask: (task: Partial<Task>) => Promise<void>
    updateTask: (id: number, task: Partial<Task>) => Promise<void>
    deleteTask: (id: number) => Promise<void>
    notes: Note[]
    createNote: (note: Partial<Note>) => Promise<void>
    updateNote: (id: number, note: Partial<Note>) => Promise<void>
    deleteNote: (id: number) => Promise<void>
}

const SubjectContext = createContext<SubjectContextType | null>(null)

export const SubjectProvider = ({ children }: { children: React.ReactNode }) => {
    const [subjects, setSubjects] = useState<Subject[]>([])
    const [tasks, setTasks] = useState<Task[]>([])
    const [notes, setNotes] = useState<Note[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const getSubjects = async () => {
        setLoading(true)
        try {
            const response = await academicService.getSubjects()
            const rawData = response && (response as any).message ? (response as any).message : response

            const data = rawData ? (Array.isArray(rawData) ? rawData : [rawData]) : []
            setSubjects(data as Subject[])
        } catch (error) {
            setError(error as string)
        } finally {
            setLoading(false)
        }
    }

    const getTasks = async () => {
        setLoading(true)
        try {
            const response = await academicService.getTasks()
            const rawData = response && (response as any).message ? (response as any).message : response

            const data = rawData ? (Array.isArray(rawData) ? rawData : [rawData]) : []
            setTasks(data as Task[])
        } catch (error) {
            setError(error as string)
        } finally {
            setLoading(false)
        }
    }

    const getNotes = async () => {
        try {
            const response = await academicService.getNotes()
            const rawData = response && (response as any).message ? (response as any).message : response
            const data = rawData ? (Array.isArray(rawData) ? rawData : [rawData]) : []
            setNotes(data as Note[])
        } catch (error) {
            console.error("Failed to fetch notes:", error)
        }
    }

    const updateSubject = async (id: number, name: string, color: string, category: string, dosen: string, room: string, schedule: string, status: string, grade: string, sks: string, semester: string) => {
        setLoading(true)
        try {
            await academicService.updateSubject(id, { name, color, category, dosen, room, schedule, status, grade, sks, semester })
            await getSubjects()
        } catch (error) {
            setError(error as string)
        } finally {
            setLoading(false)
        }
    }

    const deleteSubject = async (id: number) => {
        setLoading(true)
        try {
            await academicService.deleteSubject(id)
            await getSubjects()
        } catch (error) {
            setError(error as string)
        } finally {
            setLoading(false)
        }
    }

    const createSubject = async (name: string, color: string, category: string, dosen: string, room: string, schedule: string, status: string, grade: string, sks: string, semester: string) => {
        setLoading(true)
        try {
            await academicService.createSubject({ name, color, category, dosen, room, schedule, status, grade, sks, semester })
            await getSubjects()
        } catch (error) {
            setError(error as string)
        } finally {
            setLoading(false)
        }
    }

    const createTask = async (task: Partial<Task>) => {
        setLoading(true)
        try {
            await academicService.createTask(task)
            await getTasks()
        } catch (error) {
            setError(error as string)
        } finally {
            setLoading(false)
        }
    }

    const updateTask = async (id: number, task: Partial<Task>) => {
        setLoading(true)
        try {
            const payload = { ...task };
            if (payload.deadline) {
                payload.deadline = new Date(payload.deadline).toISOString() as any;
            }
            await academicService.updateTask(id, task)
            await getTasks()
        } catch (error) {
            setError(error as string)
        } finally {
            setLoading(false)
        }
    }

    const deleteTask = async (id: number) => {
        setLoading(true)
        try {
            await academicService.deleteTask(id)
            await getTasks()
        } catch (error) {
            setError(error as string)
        } finally {
            setLoading(false)
        }
    }

    const createNote = async (note: Partial<Note>) => {
        try {
            await academicService.createNote(note)
            await getNotes()
        } catch (error) {
            console.error("Failed to create note:", error)
        }
    }

    const updateNote = async (id: number, note: Partial<Note>) => {
        try {
            await academicService.updateNote(id, note)
            await getNotes()
        } catch (error) {
            console.error("Failed to update note:", error)
        }
    }

    const deleteNote = async (id: number) => {
        try {
            await academicService.deleteNote(id)
            await getNotes()
        } catch (error) {
            console.error("Failed to delete note:", error)
        }
    }

    useEffect(() => {
        getSubjects()
        getTasks()
        getNotes()
    }, [])

    return (
        <SubjectContext.Provider value={{ subjects, tasks, loading, error, refetch: getSubjects, updateSubject, deleteSubject, createSubject, createTask, updateTask, deleteTask, notes, createNote, updateNote, deleteNote }}>
            {children}
        </SubjectContext.Provider>
    )
}

export const useSubject = () => {
    const context = useContext(SubjectContext)
    if (!context) {
        throw new Error("useSubject must be used within a SubjectProvider")
    }
    return context
}
