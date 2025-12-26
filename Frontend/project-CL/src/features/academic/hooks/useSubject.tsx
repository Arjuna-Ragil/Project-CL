import { createContext, useContext, useEffect, useState } from "react";
import { academicService, type Subject, type Task } from "../services/academicService";

interface SubjectContextType {
    subjects: Subject[]
    tasks: Task[]
    loading: boolean
    error: string | null
    refetch: () => Promise<void>
}

const SubjectContext = createContext<SubjectContextType | null>(null)

export const SubjectProvider = ({ children }: { children: React.ReactNode }) => {
    const [subjects, setSubjects] = useState<Subject[]>([])
    const [tasks, setTasks] = useState<Task[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const getSubjects = async () => {
        setLoading(true)
        try {
            const response = await academicService.getSubjects()
            // Check if response has a 'message' property (API wrapper)
            const rawData = response && (response as any).message ? (response as any).message : response

            // Ensure data is always an array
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

    useEffect(() => {
        getSubjects()
        getTasks()
    }, [])

    return (
        <SubjectContext.Provider value={{ subjects, tasks, loading, error, refetch: getSubjects }}>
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
