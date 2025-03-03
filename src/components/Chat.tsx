import React, { useState, useEffect, useRef } from "react";
import InputBox from "./InputBox";
import Modal from "./Modal";
import Message from "./Message";
import { motion, AnimatePresence } from "framer-motion";
import "../App.css";

export interface MessageType {
	id: number;
	text: string;
	sender: "user" | "bot";
	file?: File | string | null;
	createdAt?: string;
	messageId?: string;
}

interface ChatProps {
	initialMessages?: MessageType[];
	botMessage?: MessageType | null;
	isBotTyping: boolean;
	sendMessage: (text: string, botVersion: boolean, file?: File) => void;
	onLoadMoreMessages?: () => void;
	hasMoreMessages?: boolean;
	onDownloadFileKey?: (fileKey: string) => Promise<string>;
}

const Chat: React.FC<ChatProps> = ({
	initialMessages = [],
	botMessage,
	isBotTyping,
	sendMessage,
	onLoadMoreMessages = () => {},
	hasMoreMessages = false,
	onDownloadFileKey,
}) => {
	const [messages, setMessages] = useState<MessageType[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [hasConversationStarted, setHasConversationStarted] = useState(false);
	const [attachedFile, setAttachedFile] = useState<File | null>(null);

	const [inputValue, setInputValue] = useState("");
	const [lastUserMessage, setLastUserMessage] = useState("");
	const [botVersion, setBotVersion] = useState(false);
	const messagesContainerRef = useRef<HTMLDivElement>(null);
	const topSentinelRef = useRef<HTMLDivElement>(null);
	const messagesEndRef = useRef<HTMLDivElement>(null);
	const prevScrollHeightRef = useRef<number>(0);

	useEffect(() => {
		if (initialMessages.length > 0) {
			setMessages(initialMessages);
			setHasConversationStarted(true);
		}
	}, [initialMessages]);

	const cleanBotMessage = (message: MessageType): MessageType => {
		let cleanedText = message.text
			.replace(/<thinking>.*?<\/thinking>/gs, "")
			.trim();
		cleanedText = cleanedText.replace(/<\/?answer>/g, "").trim();
		return { ...message, text: cleanedText };
	};

	useEffect(() => {
		if (botMessage) {
			const relevantContent = cleanBotMessage(botMessage);

			if (!relevantContent.text || relevantContent.text.trim() === "") {
				const errorMessage: MessageType = {
					id: Date.now(),
					text: "Ups, ha ocurrido un error generando la respuesta. Por favor, intente nuevamente.",
					sender: "bot",
				};
				setMessages((prevMessages) => [...prevMessages, errorMessage]);

				setInputValue(lastUserMessage);
			} else {
				setMessages((prevMessages) => [...prevMessages, relevantContent]);
			}
		}
	}, [botMessage]);

	useEffect(() => {
		const container = messagesContainerRef.current;
		if (!container) return;

		if (prevScrollHeightRef.current) {
			const newScrollHeight = container.scrollHeight;
			container.scrollTop = newScrollHeight - prevScrollHeightRef.current;
			prevScrollHeightRef.current = 0;
		} else {
			messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
		}
	}, [messages]);

	const handleSendMessage = (text: string, file?: File) => {
		if (!hasConversationStarted) {
			setHasConversationStarted(true);
		}

		setLastUserMessage(text);

		const newMessage: MessageType = {
			id: Date.now(),
			text,
			sender: "user",
			file,
		};
		setMessages((prev) => [...prev, newMessage]);
		sendMessage(text, botVersion, file);
	};

	const handleFileUpload = (file: File) => {
		setAttachedFile(file);
	};

	useEffect(() => {
		const container = messagesContainerRef.current;
		if (!container || !onLoadMoreMessages || !hasMoreMessages) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					prevScrollHeightRef.current = container.scrollHeight;
					onLoadMoreMessages();
				}
			},
			{
				root: container,
				threshold: 0.1,
			}
		);

		if (topSentinelRef.current) {
			observer.observe(topSentinelRef.current);
		}

		return () => {
			if (topSentinelRef.current) {
				observer.unobserve(topSentinelRef.current);
			}
		};
	}, [hasMoreMessages, onLoadMoreMessages]);

	const toggleBotVersion = () => {
		setBotVersion((prev) => !prev);
	};

	return (
		<div className="flex flex-col h-screen">
			<motion.div
				ref={messagesContainerRef}
				className={`flex-1 p-4 overflow-y-auto ${
					!hasConversationStarted ? "hidden" : ""
				}`}
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				transition={{ duration: 0.5, ease: "easeOut" }}>
				<div className="w-8/12 mx-auto">
					<div ref={topSentinelRef} />
					<AnimatePresence>
						{messages.map((msg) => (
							<motion.div
								key={msg.id}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: 20 }}
								transition={{ duration: 0.3 }}>
								<Message
									text={msg.text}
									sender={msg.sender}
									file={msg.file}
									onDownloadFileKey={onDownloadFileKey}
								/>
							</motion.div>
						))}
					</AnimatePresence>

					{isBotTyping && (
						<motion.div
							className="mb-4 flex justify-start"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.3 }}>
							<div className="w-1/2 px-4 py-6 rounded-[20px] bg-secondaryBg flex space-x-2">
								<span
									className="inline-block w-2 h-2 bg-gray-400 rounded-full animate-bounce"
									style={{ animationDelay: "0s" }}></span>
								<span
									className="inline-block w-2 h-2 bg-gray-400 rounded-full animate-bounce"
									style={{ animationDelay: "0.2s" }}></span>
								<span
									className="inline-block w-2 h-2 bg-gray-400 rounded-full animate-bounce"
									style={{ animationDelay: "0.4s" }}></span>
							</div>
						</motion.div>
					)}

					<div ref={messagesEndRef} />
				</div>
			</motion.div>

			<motion.div
				className={`${
					hasConversationStarted
						? "p-4 bg-white"
						: "flex items-center justify-center h-screen"
				}`}
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.5, ease: "easeOut" }}>
				<InputBox
					onSend={(text, file) => {
						handleSendMessage(text, file);
						if (file) setAttachedFile(null);
					}}
					openModal={() => setIsModalOpen(true)}
					hasConversationStarted={hasConversationStarted}
					attachedFile={attachedFile}
					onRemoveFile={() => setAttachedFile(null)}
					message={inputValue}
					setMessage={setInputValue}
					botVersion={botVersion}
					onToggleBotVersion={toggleBotVersion}
				/>
			</motion.div>

			<AnimatePresence>
				{isModalOpen && (
					<Modal
						isOpen={isModalOpen}
						onClose={() => setIsModalOpen(false)}
						onFileUpload={handleFileUpload}
					/>
				)}
			</AnimatePresence>
		</div>
	);
};

export default Chat;
