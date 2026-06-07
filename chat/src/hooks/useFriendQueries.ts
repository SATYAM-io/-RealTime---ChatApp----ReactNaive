import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { friendService } from "@/services/friend.service";

export const USER_KEYS = {
  all: ["users"] as const,
  discover: (Search: string) => [...USER_KEYS.all, "discover", Search] as const,
  friends: () => [...USER_KEYS.all, "friends"] as const,
};

export const useDiscoverUsers = (search: string) => {
  return useQuery({
    queryKey: USER_KEYS.discover(search),
    queryFn: () => friendService.discoverUsers(search),
    staleTime: 1000 * 60 * 5, // 5 Minutes
  });
};

export const useSendFriendRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (receiverId: string) =>
      friendService.sendFriendRequest(receiverId),
    onMutate: async (receiverId) => {
      await queryClient.cancelQueries({ queryKey: USER_KEYS.all });
      // Get cached discovered users list
      const previousUsers = queryClient.getQueryData<any[]>(
        USER_KEYS.discover(""),
      );

      if (previousUsers) {
        queryClient.setQueryData<any[]>(USER_KEYS.all, (old) => {
          if (!old) return [];
          return old.map((user) =>
            user.id === receiverId
              ? { ...user, relationship: "REQUEST_SENT" }
              : user,
          );
        });
      }
      // Return context for error handling
      return { previousUsers };
    },

    onError: (err, newTodo, context) => {
      // rollback on error

      if (context?.previousUsers) {
        // Restore previous users data
        queryClient.setQueriesData(
          { queryKey: USER_KEYS.all },
          // previousUsers is an array of query tuples; we can set the data for the specific 'all' query directly
          // using the first tuple's data if it exists
          () => {
            const first = context.previousUsers?.[0];
            return first ? first[1] : undefined;
          },
        );
      }

      alert(err);
    },
    onSettled: () => {
      // Invalidate to refetch fresh data
      queryClient.invalidateQueries({ queryKey: USER_KEYS.all });
    },
  });
};

export function useFriends() {
  return useQuery({
    queryKey: USER_KEYS.friends(),
    queryFn: () => friendService.getFriends(),
    staleTime: 1000 * 60 * 5,
  });
}
