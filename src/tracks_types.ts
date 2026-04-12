/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   tracks_types.ts                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: Pablo Escobar <sataniv.rider@gmail.com>    +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/04/07 17:40:15 by Pablo Escob       #+#    #+#             */
/*   Updated: 2026/04/12 21:35:12 by Pablo Escob      ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

export interface TopLevel {
  data:     dataArray[];
  included: Included[];
  meta:     Meta;
}

export interface dataArray {
  id:            string;
  type:          DatumType;
  attributes:    DatumAttributes;
  relationships: Relationships;
}

export interface DatumAttributes {
  title:               string;
  user:                User;
  addedAt:             Date;
  attachments:         Attachment[];
  images:              Images;
  currentUserReaction: number;
  publishedAt:         Date;
  likesCount:          number;
  isPublished:         boolean;
  duration:            number;
}

export interface Attachment {
  id:           string;
  addedAt:      Date;
  updatedAt:    Date;
  version:      number;
  url:          string;
  contentType:  ContentType;
  originalName: string;
  fileSize:     number;
}

export enum ContentType {
  AudioMPEG = "audio/mpeg",
}

export interface Images {
  main: Main[];
}

export interface Main {
  type:     MainType;
  width:    number;
  height:   number;
  fileSize: number;
  url:      string;
}

export enum MainType {
  Medium = "medium",
  Original = "original",
  Thumbnail = "thumbnail",
}

export interface User {
  id:   string;
  name: string;
}

export interface Relationships {
  artists: Artists;
}

export interface Artists {
  data: ArtistsDatum[];
}

export interface ArtistsDatum {
  id:   string;
  type: string;
}

export enum DatumType {
  Tracks = "tracks",
}

export interface Included {
  id:         string;
  type:       string;
  attributes: IncludedAttributes;
}

export interface IncludedAttributes {
  name: string;
}

export interface Meta {
  page:       number;
  pageSize:   number;
  totalCount: number;
  pagesCount: number;
  nextCursor: null;
}

