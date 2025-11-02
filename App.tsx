
import React from 'react';
import Card from './components/Card';
import { BriefcaseIcon, AcademicCapIcon, SparklesIcon, CodeBracketIcon, AtSymbolIcon, PhoneIcon, LinkedInIcon, ExternalLinkIcon } from './components/icons';

const profileImageUrl = `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAHWAQADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD2aiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACii-KACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigA-KACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigAooooAKKKKACiiigAooooAKKKKACiiigA-KACiiigAooooAKKKKACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KACiiigA-KAIKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA-KACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA-KACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigA-KACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigA-/9k=`;

const App: React.FC = () => {

  const experienceData = [
    {
      title: 'Business Development Manager',
      company: 'Endurance Crane FZ-LLC',
      period: 'Jan 2025 — Present • Dubai, UAE',
      points: [
        'Leading business development for material handling solutions and OEM crane products.',
        'Front sales, Cold calling, Client acquisition and expanding new customer database.',
        'Products: EOT Cranes, Wire rope hoists, Electric chain hoists, Manual Chain Hoist, Jib & Gantry cranes.'
      ]
    },
    {
      title: 'Senior Technical Sales Engineer',
      company: 'KG International FZCO',
      period: 'Jan 2022 — Dec 2024 (3 Years) • Dubai, UAE',
      points: [
          'Authorized distributor for INDEF / Hercules Hoist and multiple industrial brands.',
          'Front Sales, Quotations Management, Salesforce CRM, SAP order execution and After Sales Spares management.',
          'Worked with KG bearings, Hifi filters, Bonfiglioli gearboxes, HIWIN linear motion products and lubrication solutions.'
      ]
    },
    {
        title: 'Sales Engineer',
        company: 'Technomac Crane Services LLC',
        period: 'Jan 2021 - Dec 2021 (1 Year) • Dubai, UAE',
        points: [
            'Partnered with Street Cranes UK.',
            'Managed Front Sales, Quotations, CRM, SAP order execution, and After Sales Spares.',
            'Products handled: EOT Cranes, wire rope hoists, and various other crane types.'
        ]
    },
    {
        title: 'Mechanical Engineer (Sales)',
        company: 'STAHL CraneSystems GmbH',
        period: 'Nov 2007 — Dec 2020 (13 Years & 1 Month) • Dubai, UAE',
        points: [
            'Managed Sales & Quotation, AutoCAD drawings, and After Sales support.',
            'Utilized industry tools like Crane Configurators, VUF, SAP, and Salesforce.',
            'Handled both Front Sales & Backoffice Technical Sales.'
        ]
    },
    {
        title: 'Mechanical Engineer',
        company: 'Larsen & Toubro Limited',
        period: 'Aug 2004 — Oct 2007 (3 Years) • Mumbai, India',
        points: [
            'Conducted Destructive Mechanical testing (bend, tensile, hardness, impact).',
            'Supervised welding, heat treatment, and machining processes.',
            'Ensured compliance with ASME codes for various welding types.'
        ]
    }
  ];

  return (
    <div className="bg-blue-50 text-slate-700">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-blue-800">Darshan Ghadi</h1>
            <p className="text-xs text-blue-600 hidden sm:block">Mechanical Engineer • Technical Sales</p>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#about" className="text-slate-600 hover:text-blue-600 transition-colors">About</a>
            <a href="#experience" className="text-slate-600 hover:text-blue-600 transition-colors">Experience</a>
            <a href="#projects" className="text-slate-600 hover:text-blue-600 transition-colors">Projects</a>
            <a href="#education" className="text-slate-600 hover:text-blue-600 transition-colors">Education</a>
            <a href="#skills" className="text-slate-600 hover:text-blue-600 transition-colors">Skills</a>
            <a href="#contact" className="text-slate-600 hover:text-blue-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative py-20 md:py-32 overflow-hidden">
        <div className="animated-bg"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
            <img src={profileImageUrl} alt="Darshan Ghadi" className="w-48 h-48 rounded-full shadow-2xl border-4 border-white object-cover" />
            <div className="lg:text-left">
              <h2 className="text-4xl md:text-6xl font-extrabold text-slate-800">
                Hi, I'm <span className="text-blue-600">Darshan Ghadi</span>
              </h2>
              <p className="mt-4 text-lg md:text-xl max-w-2xl text-slate-600">
                Experienced Mechanical Engineer proficient in technical sales, business development, and emerging technologies including web development and AI/ML.
              </p>
              <div className="mt-8 flex justify-center lg:justify-start gap-4">
                <a href="#" className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-all transform hover:scale-105" download>Download CV</a>
                <a href="#contact" className="bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-100 transition-all transform hover:scale-105">Contact Me</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-6 py-12">
        {/* About Section */}
        <Card id="about" title="About Me">
          <p className="text-lg leading-relaxed">
            I am a Mechanical Engineer with over 18 years of extensive hands-on and sales experience in Material Handling Equipment (cranes, hoists, and related systems) in Dubai. My expertise lies in executing sales, technical quoting, and client relationship management using tools like Salesforce, Bitrix24, and SAP. I am passionate about leveraging technology to drive business growth and continuously explore new frontiers in web development and AI.
          </p>
        </Card>

        {/* Experience Section */}
        <Card id="experience" title="Experience">
          <div className="relative border-l-2 border-blue-200 pl-8 space-y-12">
            {experienceData.map((job, index) => (
              <div key={index} className="relative">
                <div className="absolute -left-[42px] top-1 h-4 w-4 rounded-full bg-blue-600 border-4 border-blue-100"></div>
                <h4 className="text-xl font-bold text-slate-800">{job.title} — <span className="font-semibold text-blue-700">{job.company}</span></h4>
                <span className="text-sm text-slate-500">{job.period}</span>
                <ul className="mt-2 list-disc list-inside text-slate-600 space-y-1">
                  {job.points.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Card>
        
        {/* Projects Section */}
        <Card id="projects" title="My Projects">
            <div className="space-y-8">
                <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-3">Web Development Projects</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                        <a href="http://www.artcranesuae.com" target="_blank" rel="noopener noreferrer" className="group flex items-center bg-blue-100 p-4 rounded-lg hover:bg-blue-200 transition-colors">
                           <ExternalLinkIcon />
                            www.artcranesuae.com
                        </a>
                        <a href="http://www.ddgeneraltrading.com" target="_blank" rel="noopener noreferrer" className="group flex items-center bg-blue-100 p-4 rounded-lg hover:bg-blue-200 transition-colors">
                            <ExternalLinkIcon />
                            www.ddgeneraltrading.com
                        </a>
                    </div>
                </div>
                 <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-3">Mobile Apps</h4>
                    <div className="bg-slate-100 p-4 rounded-lg text-center text-slate-500 italic">
                        <p>Exciting new mobile applications are in development. Coming soon!</p>
                    </div>
                </div>
                 <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-3">Mobile Games</h4>
                     <div className="bg-slate-100 p-4 rounded-lg text-center text-slate-500 italic">
                        <p>Get ready for fun! New mobile games are on the way. Coming soon!</p>
                    </div>
                </div>
            </div>
        </Card>


        {/* Education & Skills Grid */}
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
             <Card id="education" title="Education">
                <ul className="space-y-3">
                  <li className="flex items-center"><AcademicCapIcon /> <strong>BCA</strong> — Jaipur National University (2019–2022)</li>
                  <li className="flex items-center"><AcademicCapIcon /> <strong>MBA (Operations)</strong> — Jaipur National University (2017–2019)</li>
                  <li className="flex items-center"><AcademicCapIcon /> <strong>BBA</strong> — Albedo School of Business Management (2012–2015)</li>
                  <li className="flex items-center"><AcademicCapIcon /> <strong>DME (Mechanical)</strong> — L&T Institute of Technology (2000–2004)</li>
                </ul>
            </Card>
          </div>
          <div className="lg:col-span-3">
            <Card id="skills" title="Skills">
              <div className="space-y-6">
                <div className="flex items-start">
                  <BriefcaseIcon />
                  <div>
                    <h4 className="font-bold text-lg text-slate-800">Engineering & Sales</h4>
                    <p>Crane & Hoist Knowledge, AutoCAD, SAP, Salesforce, Customer Service, Technical Sales</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CodeBracketIcon />
                  <div>
                    <h4 className="font-bold text-lg text-slate-800">Technical / IT Skills</h4>
                    <p>Python, Web Development (HTML5, CSS, WordPress, Github Pages), AI/ML, Linux, GitHub, Mobile App & Game Development (Android & iOS), Cyber Security Enthusiast</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <SparklesIcon />
                  <div>
                    <h4 className="font-bold text-lg text-slate-800">Business & Soft Skills</h4>
                    <p>Negotiation, Business Development, CRM, Leadership, Sales Management</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Contact Section */}
        <Card id="contact" title="Get In Touch">
           <p className="text-lg mb-8 text-center max-w-3xl mx-auto">I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team. Feel free to reach out!</p>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <a href="mailto:darshan.ghadi@gmail.com" className="bg-blue-50/50 p-6 rounded-xl group hover:bg-blue-100 hover:scale-105 transition-all duration-300">
                <div className="flex justify-center mb-3">
                  <AtSymbolIcon />
                </div>
                <h4 className="font-bold text-slate-800 text-lg">Email</h4>
                <p className="text-blue-700 break-all group-hover:underline">darshan.ghadi@gmail.com</p>
              </a>
              <a href="tel:+971554606390" className="bg-blue-50/50 p-6 rounded-xl group hover:bg-blue-100 hover:scale-105 transition-all duration-300">
                <div className="flex justify-center mb-3">
                    <PhoneIcon />
                </div>
                <h4 className="font-bold text-slate-800 text-lg">Phone</h4>
                <p className="text-blue-700 group-hover:underline">+971 55 460 6390</p>
              </a>
              <a href="https://linkedin.com/in/darshanghadi4784" target="_blank" rel="noopener noreferrer" className="bg-blue-50/50 p-6 rounded-xl group hover:bg-blue-100 hover:scale-105 transition-all duration-300">
                <div className="flex justify-center mb-3">
                    <LinkedInIcon />
                </div>
                <h4 className="font-bold text-slate-800 text-lg">LinkedIn</h4>
                <p className="text-blue-700 group-hover:underline">/in/darshanghadi4784</p>
              </a>
           </div>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-white text-center py-4 mt-8">
        <p>© {new Date().getFullYear()} Darshan Arun Ghadi | Made in UAE by DAG</p>
      </footer>
    </div>
  );
};

export default App;
