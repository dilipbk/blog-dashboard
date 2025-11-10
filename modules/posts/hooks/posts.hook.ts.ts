import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PostProps, postSchema } from "../@types";
import { use, useEffect, useState, useTransition } from "react";
import { createPostAction } from "@/app/actions/create-post";
import {
  getAllPosts,
  getPostDetail,
  PostItemProps,
} from "@/app/actions/get-posts";
import { toast } from "@/lib/toast";
import { useParams, useRouter } from "next/navigation";
import { updatePostAction } from "@/app/actions/update-post";

const usePosts = () => {
  const [postDetail, setPostDetail] = useState<PostItemProps | null>(null);
  const {
    control,
    getValues,
    setValue,
    reset,
    formState,
    register,
    handleSubmit,
  } = useForm<PostProps>({
    defaultValues: {
      title: postDetail?.title,
      body: postDetail?.body,
    },
    resolver: zodResolver(postSchema),
  });

  const router = useRouter();
  const params = useParams();
  const postId = params.postId;

  const [creating, startCreatePostTransition] = useTransition();
  const [updating, startUpdatePostTransition] = useTransition();

  const [posts, setPosts] = useState<PostItemProps[]>([]);

  const [fetching, startPostsTransition] = useTransition();

  const [fetchingDetail, startPostDetailTransition] = useTransition();

  useEffect(() => {
    if (postDetail) reset(postDetail);
  }, [postDetail, reset]);

  useEffect(() => {
    startPostsTransition(async () => {
      const response = await getAllPosts();
      if (!response?.success && response.message) {
        toast.error(response.message);
        return setPosts([]);
      }
      setPosts(response?.data as PostItemProps[]);
    });

    if (postId)
      startPostDetailTransition(async () => {
        const response = await getPostDetail(parseInt(postId as string));
        if (!response?.success && response.message) {
          toast.error(response.message);
          return setPosts([]);
        }
        if (response?.data) setPostDetail(response?.data);
      });
  }, [postId]);

  const onSubmit = handleSubmit((data) => {
    if (postId) {
      const payload = {
        ...postDetail,
        title: data.title,
        body: data.body,
      };

      startUpdatePostTransition(async () => {
        const response = await updatePostAction(payload as PostItemProps);
        if (!response.success) return toast.error(response.message);
        toast.success(response.message);
        return router.replace("/");
      });

      return;
    }
    startCreatePostTransition(async () => {
      const response = await createPostAction(data);
      if (!response.success) return toast.error(response.message);
      toast.success(response.message);
      return router.replace("/");
    });
  });

  return {
    control,
    getValues,
    setValue,
    register,
    onSubmit,
    formState,
    pending: creating || updating,
    posts,
    fetching,
  };
};

export default usePosts;
