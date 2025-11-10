"use client";

import { Button } from "@/components/common/button";
import Icon from "@/components/common/icon";
import Input from "@/components/common/input";
import TextArea from "@/components/common/input/textarea";
import usePosts from "../hooks/posts.hook.ts";
import Spinner from "@/components/common/loader";

const CreatePostForm = () => {
  const {
    register,
    onSubmit,
    formState: { errors },
    pending,
  } = usePosts();
  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input
        register={register("title")}
        label="Title"
        name="title"
        id="title"
        error={errors.title?.message}
        placeholder="Explore next.js magic"
      />
      <Input
        // register={register()}
        type="file"
        label="Cover Image"
        id="cover-image"
        disabled
        // error={errors.cover?.message}
      />
      <TextArea
        register={register("body")}
        id="body"
        inputSize="auto"
        rootClass="col-span-full"
        rows={10}
        error={errors.body?.message}
        placeholder="Explore next.js app router, SSR and incremental rendering"
      />
      <Button
        disabled={pending}
        size="xl"
        className="w-full bg-primary/10 border text-base border-primary/50 col-span-full font-semibold"
        type="submit"
      >
        {pending ? (
          <Spinner />
        ) : (
          <>
            Create <Icon name="plus" size={28} />
          </>
        )}
      </Button>
    </form>
  );
};

export default CreatePostForm;
