export interface Track {
	data: TrackData;
}

export interface TrackData {
	id:         string;
	type:       string;
	attributes: Attributes;
}

export interface Attributes {
	title:               string;
	lyrics:              string;
	releaseDate:         Date;
	addedAt:             Date;
	updatedAt:           Date;
	duration:            number;
	likesCount:          number;
	attachments:         Attachment[];
	images:              Images;
	tags:                User[];
	artists:             User[];
	user:                User;
	isPublished:         boolean;
	publishedAt:         Date;
	currentUserReaction: number;
}

export interface User {
	id:   string;
	name: string;
}

export interface Attachment {
	id:           string;
	addedAt:      Date;
	updatedAt:    Date;
	version:      number;
	url:          string;
	contentType:  string;
	originalName: string;
	fileSize:     number;
}

export interface Images {
	main: Main[];
}

export interface Main {
	type:     string;
	width:    number;
	height:   number;
	fileSize: number;
	url:      string;
}
