const fillerWords = [
    {word: "uh", function: "Ngập ngừng", vietnamese: "Ờ", example: "Uh, I’m not sure what to say.", note: "Dừng lời cho thấy người nói đang suy nghĩ."},
    {word: "um", function: "Ngập ngừng", vietnamese: "Ừm", example: "Um, let me think about that.", note: "Giúp giữ lượt nói khi suy nghĩ."},
    {word: "er", function: "Ngập ngừng", vietnamese: "Ừ...", example: "Er... I'm not sure.", note: "Dùng khi do dự hoặc chuẩn bị nói điều gì đó."},
    {word: "eh", function: "Ngập ngừng", vietnamese: "Ừh", example: "Eh, maybe we should try another approach.", note: "Giúp người nói có thêm thời gian suy nghĩ."},
    {word: "ah", function: "Ngập ngừng", vietnamese: "À", example: "Ah, now I understand.", note: "Thể hiện nhận ra hoặc vừa chợt nhớ ra điều gì."},
    {word: "hmm", function: "Ngập ngừng", vietnamese: "Hừm", example: "Hmm, that's interesting.", note: "Thể hiện người nói đang suy nghĩ hoặc cân nhắc."},
    {word: "huh", function: "Ngập ngừng", vietnamese: "Hả?", example: "Huh, what did you say?", note: "Thể hiện ngạc nhiên hoặc không nghe rõ."},
    {word: "uhh", function: "Ngập ngừng", vietnamese: "Ờ...", example: "Uhh, I need more time.", note: "Giúp giữ lượt và biểu thị việc đang mất thời gian suy nghĩ."},
    {word: "umm", function: "Ngập ngừng", vietnamese: "Ừm...", example: "Umm, this is tricky.", note: "Giúp giữ lượt và biểu thị do dự."},
    {word: "ehm", function: "Ngập ngừng", vietnamese: "Ừm...", example: "Ehm, could you repeat that?", note: "Giống 'um', giữ lượt nói trong lúc suy nghĩ."},
    {word: "well", function: "Giữ lượt", vietnamese: "Ừ thì", example: "Well, I think we should go now.", note: "Mở đầu câu, giữ lượt nói và kết nối ý."},
    {word: "so", function: "Giữ lượt", vietnamese: "Vậy", example: "So, as I was saying, we need to start early.", note: "Mở đầu câu và nối tiếp ý trước."},
    {word: "okay", function: "Giữ lượt", vietnamese: "Được rồi", example: "Okay, let’s begin the meeting.", note: "Chốt ý trước đó và tiếp tục hay đồng ý nói chuyện."},
    {word: "alright", function: "Giữ lượt", vietnamese: "Được thôi", example: "Alright, I will do it.", note: "Đồng ý và chuẩn bị nói tiếp."},
    {word: "right", function: "Giữ lượt", vietnamese: "Đúng rồi", example: "Right, we have one more to discuss.", note: "Xác nhận điều vừa nói và chuyển sang phần khác."},
    {word: "anyway", function: "Chuyển chủ đề", vietnamese: "Dù sao", example: "Anyway, let's move on.", note: "Chuyển sang chủ đề hoặc phần tiếp theo."},
    {word: "anyhow", function: "Chuyển chủ đề", vietnamese: "Dù sao đi nữa", example: "Anyhow, as I mentioned earlier...", note: "Thêm thông tin, chuyển ý."},
    {word: "for example", function: "Liên kết", vietnamese: "Ví dụ", example: "For example, I went to France last year.", note: "Dẫn chứng, mở ví dụ."},
    {word: "for instance", function: "Liên kết", vietnamese: "Ví dụ", example: "For instance, many people use filler words.", note: "Giới thiệu ví dụ cụ thể."},
    {word: "on the other hand", function: "Liên kết", vietnamese: "Mặt khác", example: "On the other hand, this method has drawbacks.", note: "Trái ngược với ý trước, cân nhắc góc nhìn khác."},
    {word: "overall", function: "Liên kết", vietnamese: "Nhìn chung", example: "Overall, the project was successful.", note: "Kết luận/tóm lược nội dung."},
    {word: "in fact", function: "Liên kết", vietnamese: "Thật vậy", example: "In fact, we have enough time.", note: "Cung cấp thông tin thêm để làm rõ."},
    {word: "as you know", function: "Liên kết", vietnamese: "Như bạn biết", example: "As you know, deadlines are important.", note: "Giới thiệu thông tin được cho là người nghe biết."},
    {word: "speaking of", function: "Chuyển chủ đề", vietnamese: "Nói về", example: "Speaking of vacations, where would you like to go?", note: "Chuyển chủ đề sang nội dung liên quan."},
    {word: "basically", function: "Liên kết", vietnamese: "Nói chung", example: "Basically, it was a good idea.", note: "Tóm tắt và chuyển ý."},
    {word: "in short", function: "Liên kết", vietnamese: "Tóm lại", example: "In short, we need more data.", note: "Tóm lược nội dung vừa nói."},
    {word: "to sum up", function: "Liên kết", vietnamese: "Tóm lại", example: "To sum up, the experiment was a success.", note: "Tóm lược, kết luận."},
    {word: "on top of that", function: "Liên kết", vietnamese: "Hơn nữa", example: "On top of that, we have extra funding.", note: "Thêm thông tin bổ sung."},
    {word: "what's more", function: "Liên kết", vietnamese: "Hơn nữa", example: "What's more, it's a rare opportunity.", note: "Thêm thông tin nhằm nhấn mạnh."},
    {word: "by the way", function: "Chuyển chủ đề", vietnamese: "Nhân tiện", example: "By the way, did you see that email?", note: "Chuyển ý hoặc thêm thông tin thỉnh thoảng."},
    {word: "incidentally", function: "Chuyển chủ đề", vietnamese: "Tiện thể", example: "Incidentally, I met John yesterday.", note: "Giới thiệu thêm thông tin liên quan."},
    {word: "really", function: "Nhấn mạnh", vietnamese: "Thật sự", example: "That was really amazing!", note: "Nhấn mạnh cảm xúc hoặc sự thật."},
    {word: "seriously", function: "Nhấn mạnh", vietnamese: "Thật lòng", example: "Seriously, I didn't expect this.", note: "Nhấn mạnh sự nghiêm túc hoặc bất ngờ."},
    {word: "definitely", function: "Nhấn mạnh", vietnamese: "Chắc chắn", example: "I will definitely be there.", note: "Khẳng định mạnh mẽ sự chắc chắn."},
    {word: "absolutely", function: "Nhấn mạnh", vietnamese: "Hoàn toàn", example: "Absolutely, that's a great idea.", note: "Khẳng định mạnh mẽ."},
    {word: "literally", function: "Nhấn mạnh", vietnamese: "Thật sự", example: "I literally couldn't believe it.", note: "Nhấn mạnh nghĩa đen của câu nói."},
    {word: "honestly", function: "Nhấn mạnh", vietnamese: "Thành thật mà nói", example: "Honestly, I have no idea.", note: "Thể hiện sự thành thật."},
    {word: "indeed", function: "Nhấn mạnh", vietnamese: "Thật vậy", example: "Indeed, that was unexpected.", note: "Xác nhận sự đúng đắn của điều vừa nói."},
    {word: "truly", function: "Nhấn mạnh", vietnamese: "Thật lòng", example: "Truly, I appreciate it.", note: "Xác nhận/chân thành."},
    {word: "kind of", function: "Làm mềm", vietnamese: "Phần nào", example: "I'm kind of tired.", note: "Làm giảm độ chắc chắn, mềm hóa câu nói."},
    {word: "sort of", function: "Làm mềm", vietnamese: "Phần nào", example: "It was sort of difficult.", note: "Làm giảm mức độ chắc chắn."},
    {word: "maybe", function: "Làm mềm", vietnamese: "Có thể", example: "Maybe we could go tomorrow.", note: "Đưa ra khả năng, mềm hóa đề nghị."},
    {word: "perhaps", function: "Làm mềm", vietnamese: "Có lẽ", example: "Perhaps we should reconsider.", note: "Đưa ra khả năng, nghi vấn nhẹ."},
    {word: "just", function: "Làm mềm", vietnamese: "Chỉ", example: "It's just a suggestion.", note: "Giúp mềm hóa phát ngôn."},
    {word: "somewhat", function: "Làm mềm", vietnamese: "Hơi hơi", example: "I was somewhat confused.", note: "Giảm mức độ, thể hiện không chắc chắn."},
    {word: "a bit", function: "Làm mềm", vietnamese: "Một chút", example: "I'm a bit busy right now.", note: "Giảm mức độ."},
    {word: "a little", function: "Làm mềm", vietnamese: "Một chút", example: "Can you wait a little?", note: "Giảm mức độ."},
    {word: "could", function: "Làm mềm", vietnamese: "Có thể", example: "We could try that.", note: "Thể hiện khả năng/kế hoạch nhẹ."},
    {word: "would", function: "Làm mềm", vietnamese: "Sẽ", example: "I would say this is okay.", note: "Giữ lịch sự, mềm hóa câu."},
    {word: "I mean", function: "Rõ nghĩa", vietnamese: "Ý tôi là", example: "I mean, it's not that easy.", note: "Dùng để giải thích hoặc điều chỉnh ý nói."},
    {word: "that is", function: "Rõ nghĩa", vietnamese: "Nghĩa là", example: "That is, we need more time.", note: "Giải thích rõ ý trước đó."},
    {word: "say", function: "Rõ nghĩa", vietnamese: "Nói cách khác", example: "Say, we start tomorrow.", note: "Mở đầu điều khoản, tương tự 'for example'."},
    {word: "as I said", function: "Rõ nghĩa", vietnamese: "Như tôi đã nói", example: "As I said, it's important.", note: "Nhắc lại ý đã nêu."},
    {word: "as I told you", function: "Rõ nghĩa", vietnamese: "Như đã nói với bạn", example: "As I told you, this is crucial.", note: "Nhắc lại điều đã nói."},
    {word: "you know", function: "Rõ nghĩa", vietnamese: "Bạn biết đấy", example: "You know, it's quite funny.", note: "Kiểm tra sự hiểu biết hoặc thu hút người nghe."},
    {word: "in other words", function: "Rõ nghĩa", vietnamese: "Nói cách khác", example: "In other words, we need to start now.", note: "Diễn giải lại ý."},
    {word: "to be honest", function: "Thái độ", vietnamese: "Thành thật mà nói", example: "To be honest, I didn't enjoy the movie.", note: "Thể hiện thái độ thành thật."},
    {word: "frankly", function: "Thái độ", vietnamese: "Thành thật mà nói", example: "Frankly, I'm not impressed.", note: "Biểu lộ thái độ thẳng thắn."},
    {word: "to tell the truth", function: "Thái độ", vietnamese: "Nói thật", example: "To tell the truth, I was surprised.", note: "Thể hiện sự thật lòng."},
    {word: "to be fair", function: "Thái độ", vietnamese: "Công bằng mà nói", example: "To be fair, she did her best.", note: "Thể hiện đánh giá công bằng."},
    {word: "quite frankly", function: "Thái độ", vietnamese: "Thật sự mà nói", example: "Quite frankly, I don't care.", note: "Cách nói nhấn mạnh thái độ."},
    {word: "believe me", function: "Thái độ", vietnamese: "Tin tôi đi", example: "Believe me, you're right.", note: "Yêu cầu nghe lời nói."},
    {word: "I promise", function: "Thái độ", vietnamese: "Tôi hứa", example: "I promise I'll finish it.", note: "Cam kết chắc chắn, bày tỏ thái độ."},
    {word: "for crying out loud", function: "Thái độ", vietnamese: "Kêu trời", example: "For crying out loud, hurry up!", note: "Thể hiện cảm xúc, bực tức."},
    {word: "for heaven's sake", function: "Thái độ", vietnamese: "Vì trời ơi", example: "For heaven's sake, be quiet!", note: "Thể hiện cảm xúc mạnh mẽ."},
    {word: "needless to say", function: "Thái độ", vietnamese: "Không cần nói thêm", example: "Needless to say, we should hurry.", note: "Giới thiệu điều hiển nhiên."},
    {word: "on a side note", function: "Chuyển chủ đề", vietnamese: "Nhân tiện", example: "On a side note, I bought a new car.", note: "Chuyển sang đề tài khác liên quan."},
    {word: "moving on", function: "Chuyển chủ đề", vietnamese: "Tiếp tục", example: "Moving on, let's talk about budget.", note: "Bắt đầu chủ đề mới."},
    {word: "that reminds me", function: "Chuyển chủ đề", vietnamese: "Nhắc mới nhớ", example: "That reminds me, I have to call Mom.", note: "Đổi chủ đề dựa trên gợi nhớ."},
    {word: "secondly", function: "Chuyển chủ đề", vietnamese: "Thứ hai", example: "Secondly, I'd like to add...", note: "Bắt đầu điểm thứ hai."},
    {word: "finally", function: "Chuyển chủ đề", vietnamese: "Cuối cùng", example: "Finally, let's conclude.", note: "Bắt đầu điểm cuối."},
    {word: "so anyway", function: "Chuyển chủ đề", vietnamese: "Dù sao", example: "So anyway, we should go.", note: "Chuyển qua phần tiếp theo."},
    {word: "hey", function: "Thu hút chú ý", vietnamese: "Này", example: "Hey, look at this!", note: "Gọi sự chú ý của người nghe."},
    {word: "listen", function: "Thu hút chú ý", vietnamese: "Nghe này", example: "Listen, this is important.", note: "Yêu cầu sự chú ý."},
    {word: "listen up", function: "Thu hút chú ý", vietnamese: "Chú ý", example: "Listen up, class!", note: "Yêu cầu sự chú ý mạnh mẽ."},
    {word: "look", function: "Thu hút chú ý", vietnamese: "Nhìn này", example: "Look, this is what happened.", note: "Yêu cầu chú ý vào điều đang nói."},
    {word: "see", function: "Thu hút chú ý", vietnamese: "Thấy chưa", example: "See, that's how it works.", note: "Thu hút sự chú ý vào thông tin."},
    {word: "guess what", function: "Thu hút chú ý", vietnamese: "Đoán xem", example: "Guess what! I got a promotion.", note: "Gây sự tò mò."},
    {word: "you know", function: "Thu hút chú ý", vietnamese: "Bạn biết đấy", example: "You know, this reminds me of something.", note: "Gợi sự đồng cảm, gần gũi."},
    {word: "I tell you", function: "Thu hút chú ý", vietnamese: "Tôi nói thật", example: "I tell you, it's amazing.", note: "Nhấn mạnh điều sắp nói."},
    {word: "I think", function: "Bảo lưu", vietnamese: "Tôi nghĩ", example: "I think we should try again.", note: "Thể hiện ý kiến chủ quan, không chắc chắn."},
    {word: "I guess", function: "Bảo lưu", vietnamese: "Tôi đoán", example: "I guess it's going to rain.", note: "Thể hiện phỏng đoán, không chắc chắn."},
    {word: "perhaps", function: "Bảo lưu", vietnamese: "Có thể", example: "Perhaps he'll be here soon.", note: "Đưa ra khả năng."},
    {word: "I suppose", function: "Bảo lưu", vietnamese: "Tôi cho rằng", example: "I suppose that's true.", note: "Diễn đạt ý kiến có điều kiện."},
    {word: "as far as I know", function: "Bảo lưu", vietnamese: "Theo như tôi biết", example: "As far as I know, it's optional.", note: "Giới hạn phạm vi thông tin."},
    {word: "might", function: "Bảo lưu", vietnamese: "Có thể", example: "We might go tomorrow.", note: "Biểu thị khả năng."},
    {word: "could", function: "Bảo lưu", vietnamese: "Có thể", example: "It could work.", note: "Biểu thị khả năng."},
    {word: "right?", function: "Xác nhận", vietnamese: "Đúng không?", example: "We will meet at 5, right?", note: "Hỏi xác nhận thông tin."},
    {word: "okay?", function: "Xác nhận", vietnamese: "Ổn chứ?", example: "This is clear now, okay?", note: "Hỏi xác nhận."},
    {word: "you know?", function: "Xác nhận", vietnamese: "Bạn biết chứ?", example: "I told her already, you know?", note: "Hỏi xem người nghe có hiểu không."},
    {word: "isn't it?", function: "Xác nhận", vietnamese: "Phải không?", example: "Nice day, isn't it?", note: "Hỏi xác nhận."},
    {word: "got it?", function: "Xác nhận", vietnamese: "Hiểu chứ?", example: "We leave at 6, got it?", note: "Hỏi xác nhận."},
    {word: "understand?", function: "Xác nhận", vietnamese: "Bạn hiểu không?", example: "Explain it, understand?", note: "Hỏi xác nhận."},
    {word: "right", function: "Xác nhận", vietnamese: "Đúng vậy", example: "It's your turn next, right.", note: "Xác nhận lại thông tin."},
    {word: "yeah", function: "Phản hồi", vietnamese: "Ừ", example: "Yeah, I agree.", note: "Tỏ thái độ đồng ý, duy trì tương tác."},
    {word: "yes", function: "Phản hồi", vietnamese: "Vâng", example: "Yes, that's correct.", note: "Xác nhận, đồng ý."},
    {word: "uh-huh", function: "Phản hồi", vietnamese: "Ừm", example: "Uh-huh, go on.", note: "Xác nhận lắng nghe."},
    {word: "mm-hmm", function: "Phản hồi", vietnamese: "Ừm", example: "Mm-hmm, I see.", note: "Xác nhận lắng nghe."},
    {word: "I see", function: "Phản hồi", vietnamese: "Tôi hiểu rồi", example: "I see, that makes sense.", note: "Thể hiện hiểu và đồng cảm."},
    {word: "got it", function: "Phản hồi", vietnamese: "Hiểu rồi", example: "Got it, I'll do that.", note: "Thể hiện đã hiểu và đồng ý."},
    {word: "in short", function: "Liên kết", vietnamese: "Tóm lại", example: "In short, there's no solution.", note: "Tóm lược, kết thúc ý."},
    {word: "I guess so", function: "Xác nhận", vietnamese: "Tôi đoán vậy", example: "It's okay, I guess so.", note: "Xác nhận với sự không chắc chắn."},
    {word: "indeed", function: "Nhấn mạnh", vietnamese: "Thật vậy", example: "Indeed, that was amazing.", note: "Khẳng định sự thật."},
    {word: "to begin with", function: "Liên kết", vietnamese: "Đầu tiên", example: "To begin with, let's review the plan.", note: "Bắt đầu danh sách hoặc chủ đề."},
    {word: "first of all", function: "Liên kết", vietnamese: "Trước tiên", example: "First of all, I'd like to thank everyone.", note: "Bắt đầu điểm đầu tiên trong chuỗi."},
    {word: "meanwhile", function: "Liên kết", vietnamese: "Trong khi đó", example: "Meanwhile, the kids were playing outside.", note: "Bổ sung thông tin song song."},
    {word: "therefore", function: "Nhấn mạnh", vietnamese: "Vì vậy", example: "Therefore, we must proceed with caution.", note: "Kết luận logic từ thông tin trước."},
    {word: "thus", function: "Nhấn mạnh", vietnamese: "Do đó", example: "Thus, we can conclude the theory holds.", note: "Kết luận logic."},
    {word: "rather", function: "Làm mềm", vietnamese: "Khá", example: "It's rather cold today.", note: "Giảm nhẹ tính chính xác."},
    {word: "actually", function: "Chuyển chủ đề", vietnamese: "Thật ra", example: "Actually, I think we should stop here.", note: "Sửa hoặc chỉnh lại thông tin."},
    {word: "I reckon", function: "Bảo lưu", vietnamese: "Tôi nghĩ", example: "I reckon he's telling the truth.", note: "Đưa ra ý kiến chủ quan."},
    {word: "I mean to say", function: "Rõ nghĩa", vietnamese: "Ý tôi muốn nói", example: "I mean to say, it's not that serious.", note: "Giải thích lại ý nói."},
    {word: "that is to say", function: "Rõ nghĩa", vietnamese: "Nói cách khác", example: "That is to say, we are stuck.", note: "Diễn giải lại thông tin."},
    {word: "as a matter of fact", function: "Thái độ", vietnamese: "Thật ra", example: "As a matter of fact, I know her.", note: "Nhấn mạnh sự thật hoặc ngạc nhiên."},
    {word: "in the meantime", function: "Liên kết", vietnamese: "Trong lúc đó", example: "In the meantime, let's prepare dinner.", note: "Thông báo việc khác diễn ra song song."},
    {word: "as I said", function: "Rõ nghĩa", vietnamese: "Như tôi đã nói", example: "As I said, time is short.", note: "Nhắc lại nội dung đã nói."},
    {word: "let's say", function: "Rõ nghĩa", vietnamese: "Giả sử", example: "Let's say we finish early, then what?", note: "Đưa giả thiết để minh họa."},
    {word: "imagine", function: "Thu hút chú ý", vietnamese: "Hãy tưởng tượng", example: "Imagine, you wake up in Paris.", note: "Gây tò mò, mời ngẫm."},
    {word: "buddy", function: "Thu hút chú ý", vietnamese: "Bạn ơi", example: "Buddy, we need to talk.", note: "Gọi thân mật."},
    {word: "trust me", function: "Thái độ", vietnamese: "Tin tôi đi", example: "Trust me, it's going to work.", note: "Yêu cầu tin tưởng."},
    {word: "makes sense", function: "Xác nhận", vietnamese: "Có lý không", example: "This makes sense, right?", note: "Hỏi xác nhận tính hợp lý."},
    {word: "I guess I'm right", function: "Xác nhận", vietnamese: "Tôi đúng chứ", example: "I guess I'm right, aren't I?", note: "Xác nhận với sự khiêm tốn."},
    {word: "you see?", function: "Xác nhận", vietnamese: "Bạn thấy chưa?", example: "It's not that hard, you see?", note: "Hỏi kiểm tra sự hiểu."},
    {word: "I got you", function: "Phản hồi", vietnamese: "Tôi hiểu rồi", example: "I got you, I will do it.", note: "Thể hiện đã hiểu."},
    {word: "oh yeah", function: "Phản hồi", vietnamese: "Ừ đúng rồi", example: "Oh yeah, that's right!", note: "Thể hiện bất ngờ nhận ra."},
    {word: "no kidding", function: "Nhấn mạnh", vietnamese: "Không đùa đâu", example: "No kidding, I really did it.", note: "Xác nhận sự thật."},
    {word: "listen to me", function: "Thu hút chú ý", vietnamese: "Hãy nghe tôi", example: "Listen to me, this is important.", note: "Yêu cầu chú ý."},
    {word: "just saying", function: "Rõ nghĩa", vietnamese: "Tôi chỉ nói thế thôi", example: "I'm just saying, maybe it's too late.", note: "Giảm thiểu mức độ của ý vừa nói."},
    {word: "how about that", function: "Xác nhận", vietnamese: "Thấy thế nào", example: "We won, how about that?", note: "Hỏi sự đồng ý, phấn khởi."},
    {word: "nope", function: "Phản hồi", vietnamese: "Không", example: "Nope, I haven't finished yet.", note: "Phản hồi phủ định."},
    {word: "okay then", function: "Giữ lượt", vietnamese: "Được rồi", example: "Okay then, let's move forward.", note: "Chốt ý và chuyển tiếp."},
    {word: "no idea", function: "Phản hồi", vietnamese: "Không biết", example: "I have no idea what you're saying.", note: "Thể hiện không biết."},
    {word: "come on", function: "Thu hút chú ý", vietnamese: "Thôi nào", example: "Come on, hurry up!", note: "Thúc giục."},
    {word: "I wonder", function: "Bảo lưu", vietnamese: "Tôi tự hỏi", example: "I wonder if this is possible.", note: "Bày tỏ sự tò mò."},
    {word: "should be", function: "Bảo lưu", vietnamese: "Chắc là", example: "That should be enough.", note: "Biểu thị dự đoán, không chắc chắn."},
    {word: "I have to say", function: "Thái độ", vietnamese: "Tôi phải nói", example: "I have to say, I'm impressed.", note: "Thể hiện cảm xúc cá nhân."},
    {word: "I swear", function: "Thái độ", vietnamese: "Tôi thề", example: "I swear, I didn't do it.", note: "Cam đoan tin cậy."},
    {word: "I am not sure if", function: "Bảo lưu", vietnamese: "Tôi không chắc liệu", example: "I am not sure if we can do it.", note: "Thể hiện sự không chắc chắn."},
    {word: "from what I can tell", function: "Bảo lưu", vietnamese: "Theo tôi thấy", example: "From what I can tell, it's fine.", note: "Đưa ra phán đoán cá nhân."},
    {word: "honestly", function: "Nhấn mạnh", vietnamese: "Thành thật", example: "Honestly, I don't believe it.", note: "Thể hiện thành thật."},
    {word: "in my opinion", function: "Thái độ", vietnamese: "Theo ý kiến tôi", example: "In my opinion, it's too expensive.", note: "Đưa ra nhận định cá nhân."}
];


const tableBody = document.querySelector("#filler-table tbody");

function renderTable(filteredWords) {
    tableBody.innerHTML = "";
    filteredWords.forEach(word => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${word.word}</td>
            <td>${word.function}</td>
            <td>${word.vietnamese}</td>
            <td>${word.example}</td>
            <td>${word.note}</td>
        `;
        tableBody.appendChild(row);
    });
}

function searchWords() {
    const query = document.getElementById("search").value.toLowerCase();
    const filteredWords = fillerWords.filter(word => 
        word.word.toLowerCase().includes(query) || 
        word.function.toLowerCase().includes(query) || 
        word.vietnamese.toLowerCase().includes(query) || 
        word.example.toLowerCase().includes(query) || 
        word.note.toLowerCase().includes(query)
    );
    renderTable(filteredWords);
}

renderTable(fillerWords);