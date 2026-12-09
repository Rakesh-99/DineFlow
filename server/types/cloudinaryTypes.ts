export type cloudinaryImageType = {
  url: string;
  public_id: string;
  resource_type: "image" | "video" | "raw" | "auto";
};
export type cloudinaryConfigsType = {
  cloud_name: string;
  api_key: string;
  api_secret: string;
};
