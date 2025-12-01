import axios from "@/utils/axios";
import { useQuery } from "@tanstack/react-query";

const getProjects = async ({ status, sortBy, sortOrder, priority, search }: { status?: string, sortBy?: string, sortOrder?: string, priority?: string, search?: string }) => {
  const response = await axios.get(`/projects?status=${status}&sortBy=${sortBy}&sortOrder=${sortOrder}&priority=${priority}&search=${search}`)
  return response.data;
}

export const useGetProjects = ({ status, sortBy, sortOrder, priority, search }: { status?: string, sortBy?: string, sortOrder?: string, priority?: string, search?: string }) => {
  return useQuery({
    queryKey: ['get-projects'],
    queryFn: () => getProjects({ status, sortBy, sortOrder, priority, search }),
  })
}

const getTeams = async () => {
  const response = await axios.get('/team')
  return response.data;
}

export const useGetTeams = () => {
  return useQuery({
    queryKey: ['get-teams'],
    queryFn: getTeams,
    // staleTime: 5 * 60 * 1000,
    // refetchOnWindowFocus: false,
  })
}