"use server";

import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  DeleteCommand,
} from "@aws-sdk/lib-dynamodb";
import { Resource } from "sst";
import { revalidatePath } from "next/cache";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

// 1. Fetch all tasks
export async function getTodos() {
  const command = new ScanCommand({
    TableName: Resource.Todos.name,
  });
  const response = await docClient.send(command);
  return response.Items || [];
}

// 2. Add a new task (using FormData from our UI)
export async function addTodo(formData: FormData) {
  const text = formData.get("text") as string;
  if (!text || !text.trim()) return;

  const id = Date.now().toString();
  const command = new PutCommand({
    TableName: Resource.Todos.name,
    Item: { id, text },
  });

  await docClient.send(command);
  revalidatePath("/"); // Instantly refresh the page with the new data
}

// 3. Delete a task
export async function deleteTodo(formData: FormData) {
  const id = formData.get("id") as string;
  const command = new DeleteCommand({
    TableName: Resource.Todos.name,
    Key: { id },
  });

  await docClient.send(command);
  revalidatePath("/");
}
