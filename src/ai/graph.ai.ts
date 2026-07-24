import { StateSchema, MessagesValue, type GraphNode, StateGraph, START, END } from "@langchain/langgraph";
import { cohereModel, mistralModel, judgeModel } from "./model.ai.js";
import { createAgent } from "langchain";
import { z } from "zod";

const judgeSchema = z.object({
    solution_1_score: z.number().default(0),
    solution_2_score: z.number().default(0),
    solution_1_reasoning: z.string().default(""),
    solution_2_reasoning: z.string().default(""),
});

const State = new StateSchema({
    problem: z.string().default(""),
    solution_1: z.string().default(""),
    solution_2: z.string().default(""),
    judge: judgeSchema.default({
        solution_1_score: 0,
        solution_2_score: 0,
        solution_1_reasoning: "",
        solution_2_reasoning: "",
    }),
});

const solutionNode: GraphNode<typeof State> = async (state) => {
    const [mistral_solution, cohere_solution] = await Promise.all([
        mistralModel.invoke(state.problem),
        cohereModel.invoke(state.problem),
    ]);

    return {
        solution_1: mistral_solution.text,
        solution_2: cohere_solution.text,
    };
};

const judgeNode: GraphNode<typeof State> = async (state) => {
    const { problem, solution_1, solution_2 } = state;

    const agent = createAgent({
        model: judgeModel,
        responseFormat: judgeSchema,
    });

    const result = await agent.invoke({
        messages: [
            {
                role: "user",
                content: `You are judging two candidate solutions to the same problem.

Problem:
${problem}

Solution 1 (Mistral):
${solution_1}

Solution 2 (Cohere):
${solution_2}

Score each solution from 0 to 10 based on correctness, clarity, and completeness. Provide brief reasoning for each score.`,
            },
        ],
    });

    return {
        judge: result.structuredResponse,
    };
};

const graph = new StateGraph(State)
    .addNode("solution", solutionNode)
    .addNode("judge", judgeNode)
    .addEdge(START, "solution")
    .addEdge("solution", "judge")
    .addEdge("judge", END)
    .compile();

export default graph;